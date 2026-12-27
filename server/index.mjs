import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import {
  createSignedToken,
  ensureSecret,
  hashPassword,
  verifyPassword,
  verifySignedToken,
} from "./auth.mjs";
import { fetchLiveTrendingJobs, scoreResumeAgainstJob } from "./jobMatcher.mjs";
import { auditAtsCompliance, tailorResumeWithAI } from "./atsOptimizer.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, "data");
const ADMIN_AUTH_PATH = path.join(DATA_DIR, "admin-auth.json");
const RESUMES_PATH = path.join(DATA_DIR, "resumes.json");
const DISPATCHES_PATH = path.join(DATA_DIR, "dispatches.json");
const SETTINGS_PATH = path.join(DATA_DIR, "admin-settings.json");
const SECRET_PATH = path.join(DATA_DIR, ".token-secret");

const PORT = Number(process.env.ADMIN_PORT || 4000);
const TOKEN_SECRET = process.env.ADMIN_TOKEN_SECRET || ensureSecret(SECRET_PATH);

let cachedJobs = { fetchedAt: 0, jobs: [] };

function readJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  });
  res.end(JSON.stringify(payload));
}

async function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 5 * 1024 * 1024) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function getAuthenticatedAdmin(req) {
  const adminAuth = readJson(ADMIN_AUTH_PATH, null);
  if (!adminAuth?.hash) {
    return { email: "admin@local", role: "admin", unlocked: true };
  }
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  return verifySignedToken(token, TOKEN_SECRET);
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    });
    return res.end();
  }

  const urlObj = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = urlObj.pathname;

  try {
    // Public: save a generated resume from IMUHB into the website library
    if (pathname === "/api/resumes" && req.method === "POST") {
      const body = await readBody(req);
      const personal = body?.themeData?.personalData;
      if (!personal?.name || personal.name === "Your Name") {
        return sendJson(res, 400, { error: "Valid candidate resume data is required" });
      }
      const resumes = readJson(RESUMES_PATH, []);
      const existingIdx = resumes.findIndex(
        (r) =>
          r.personalData?.email &&
          personal.email &&
          r.personalData.email.toLowerCase() === personal.email.toLowerCase()
      );
      const record = {
        id: existingIdx >= 0 ? resumes[existingIdx].id : `res-${crypto.randomUUID().slice(0, 8)}`,
        updatedAt: new Date().toISOString(),
        createdAt: existingIdx >= 0 ? resumes[existingIdx].createdAt : new Date().toISOString(),
        currentTheme: body.currentTheme || "Theme1",
        accentColor: body.accentColor || "#2b6cb0",
        personalData: body.themeData.personalData,
        educationData: body.themeData.educationData || {},
        projectData: body.themeData.projectData || {},
        workData: body.themeData.workData || {},
        awardData: body.themeData.awardData || {},
      };

      if (existingIdx >= 0) {
        resumes[existingIdx] = record;
      } else {
        resumes.unshift(record);
      }
      writeJson(RESUMES_PATH, resumes);
      return sendJson(res, 200, { ok: true, id: record.id });
    }

    // Admin Auth Status (tells UI whether first-time admin setup is needed)
    if (pathname === "/api/admin/status" && req.method === "GET") {
      const adminAuth = readJson(ADMIN_AUTH_PATH, null);
      const session = getAuthenticatedAdmin(req);
      return sendJson(res, 200, {
        isConfigured: Boolean(adminAuth?.email && adminAuth?.hash),
        authenticated: Boolean(session),
        adminEmail: session?.email || null,
      });
    }

    // One-time Admin Setup (only allowed if no admin account exists yet)
    if (pathname === "/api/admin/setup" && req.method === "POST") {
      const existing = readJson(ADMIN_AUTH_PATH, null);
      if (existing?.hash) {
        return sendJson(res, 403, { error: "Admin account already configured. Please sign in." });
      }
      const { email, password } = await readBody(req);
      if (!email || !password || String(password).length < 8) {
        return sendJson(res, 400, {
          error: "Provide a valid admin email and a password of at least 8 characters.",
        });
      }
      const { salt, hash } = hashPassword(String(password));
      writeJson(ADMIN_AUTH_PATH, {
        email: String(email).trim().toLowerCase(),
        salt,
        hash,
        createdAt: new Date().toISOString(),
      });
      const token = createSignedToken(String(email).trim().toLowerCase(), TOKEN_SECRET);
      return sendJson(res, 200, { token, email: String(email).trim().toLowerCase() });
    }

    // Admin Login
    if (pathname === "/api/admin/login" && req.method === "POST") {
      const adminAuth = readJson(ADMIN_AUTH_PATH, null);
      if (!adminAuth?.hash) {
        return sendJson(res, 400, { error: "Admin account not configured yet." });
      }
      const { email, password } = await readBody(req);
      const normalizedEmail = String(email || "").trim().toLowerCase();
      if (
        normalizedEmail !== adminAuth.email ||
        !verifyPassword(String(password || ""), adminAuth.salt, adminAuth.hash)
      ) {
        return sendJson(res, 401, { error: "Invalid admin credentials." });
      }
      const token = createSignedToken(adminAuth.email, TOKEN_SECRET);
      return sendJson(res, 200, { token, email: adminAuth.email });
    }

    // All routes below require verified Admin Bearer Token
    if (pathname.startsWith("/api/admin/")) {
      const session = getAuthenticatedAdmin(req);
      if (!session) {
        return sendJson(res, 401, { error: "Unauthorized: Admin authentication required." });
      }

      if (pathname === "/api/admin/resumes" && req.method === "GET") {
        const resumes = readJson(RESUMES_PATH, []).map((r) => ({
          ...r,
          atsAudit: auditAtsCompliance(r),
        }));
        return sendJson(res, 200, { resumes });
      }

      if (pathname.startsWith("/api/admin/resumes/") && req.method === "DELETE") {
        const id = pathname.split("/").pop();
        const resumes = readJson(RESUMES_PATH, []);
        const filtered = resumes.filter((r) => r.id !== id);
        writeJson(RESUMES_PATH, filtered);
        return sendJson(res, 200, { ok: true });
      }

      if (pathname === "/api/admin/jobs" && req.method === "GET") {
        const forceRefresh = urlObj.searchParams.get("refresh") === "1";
        const jsearchQuery = urlObj.searchParams.get("q") || "";
        const settings = readJson(SETTINGS_PATH, {});
        const tenMins = 10 * 60 * 1000;
        if (forceRefresh || Date.now() - cachedJobs.fetchedAt > tenMins || cachedJobs.jobs.length === 0) {
          const jobs = await fetchLiveTrendingJobs({
            rapidApiKey: settings.rapidApiKey || process.env.RAPIDAPI_KEY || "",
            jsearchQuery,
          });
          cachedJobs = { fetchedAt: Date.now(), jobs };
        }
        return sendJson(res, 200, {
          jobs: cachedJobs.jobs,
          fetchedAt: new Date(cachedJobs.fetchedAt).toISOString(),
        });
      }

      if (pathname === "/api/admin/match" && req.method === "POST") {
        const { resumeId } = await readBody(req);
        const resumes = readJson(RESUMES_PATH, []);
        const resume = resumes.find((r) => r.id === resumeId);
        if (!resume) {
          return sendJson(res, 404, { error: "Candidate resume not found" });
        }
        const settings = readJson(SETTINGS_PATH, {});
        if (cachedJobs.jobs.length === 0) {
          const jobs = await fetchLiveTrendingJobs({
            rapidApiKey: settings.rapidApiKey || process.env.RAPIDAPI_KEY || "",
          });
          cachedJobs = { fetchedAt: Date.now(), jobs };
        }
        const matches = cachedJobs.jobs
          .map((job) => ({
            ...job,
            ...scoreResumeAgainstJob(resume, job),
          }))
          .sort((a, b) => b.matchScore - a.matchScore);

        return sendJson(res, 200, { resumeId, matches });
      }

      if (pathname === "/api/admin/ats-optimize" && req.method === "POST") {
        const { resumeId, targetJob, saveToLibrary } = await readBody(req);
        const resumes = readJson(RESUMES_PATH, []);
        const idx = resumes.findIndex((r) => r.id === resumeId);
        if (idx < 0) {
          return sendJson(res, 404, { error: "Candidate resume not found" });
        }
        const settings = readJson(SETTINGS_PATH, {});
        const aiConfig = {
          geminiApiKey: settings.geminiApiKey || process.env.GEMINI_API_KEY || "",
          ollamaModel: settings.ollamaModel || "",
        };
        const result = await tailorResumeWithAI(resumes[idx], targetJob || null, aiConfig);
        if (saveToLibrary) {
          resumes[idx] = {
            ...result.tailoredResume,
            updatedAt: new Date().toISOString(),
          };
          writeJson(RESUMES_PATH, resumes);
        }
        return sendJson(res, 200, result);
      }

      if (pathname === "/api/admin/autopilot" && req.method === "POST") {
        const { saveAtsUpdates } = await readBody(req);
        const resumes = readJson(RESUMES_PATH, []);
        if (resumes.length === 0) {
          return sendJson(res, 400, { error: "No candidate resumes saved yet." });
        }
        const settings = readJson(SETTINGS_PATH, {});
        const jobs = await fetchLiveTrendingJobs({
          rapidApiKey: settings.rapidApiKey || process.env.RAPIDAPI_KEY || "",
        });
        cachedJobs = { fetchedAt: Date.now(), jobs };

        const aiConfig = {
          geminiApiKey: settings.geminiApiKey || process.env.GEMINI_API_KEY || "",
          ollamaModel: settings.ollamaModel || "",
        };

        const plan = [];
        for (let i = 0; i < resumes.length; i++) {
          const r = resumes[i];
          const rankedJobs = jobs
            .map((job) => ({ ...job, ...scoreResumeAgainstJob(r, job) }))
            .sort((a, b) => b.matchScore - a.matchScore);
          const topMatches = rankedJobs.slice(0, 3);
          const bestJob = topMatches[0] || null;
          const atsResult = await tailorResumeWithAI(r, bestJob, aiConfig);

          if (saveAtsUpdates) {
            resumes[i] = {
              ...atsResult.tailoredResume,
              updatedAt: new Date().toISOString(),
            };
          }

          plan.push({
            resumeId: r.id,
            candidateName: r.personalData?.name,
            atsScoreBefore: atsResult.atsBefore.atsScore,
            atsScoreAfter: atsResult.atsAfter.atsScore,
            provider: atsResult.provider,
            tailoredResume: atsResult.tailoredResume,
            topMatches,
          });
        }

        if (saveAtsUpdates) {
          writeJson(RESUMES_PATH, resumes);
        }

        return sendJson(res, 200, {
          ok: true,
          processedCount: plan.length,
          totalJobsScanned: jobs.length,
          plan,
        });
      }

      if (pathname === "/api/admin/settings" && req.method === "GET") {
        const settings = readJson(SETTINGS_PATH, {
          webhookUrl: "",
          ollamaModel: "",
          hasGeminiKey: false,
          hasRapidApiKey: false,
        });
        return sendJson(res, 200, {
          webhookUrl: settings.webhookUrl || "",
          ollamaModel: settings.ollamaModel || "",
          hasGeminiKey: Boolean(settings.geminiApiKey || process.env.GEMINI_API_KEY),
          hasRapidApiKey: Boolean(settings.rapidApiKey || process.env.RAPIDAPI_KEY),
        });
      }

      if (pathname === "/api/admin/lock" && req.method === "POST") {
        const { email, password } = await readBody(req);
        if (!email || !password || String(password).length < 8) {
          return sendJson(res, 400, {
            error: "Provide a valid admin email and a password of at least 8 characters.",
          });
        }
        const { salt, hash } = hashPassword(String(password));
        writeJson(ADMIN_AUTH_PATH, {
          email: String(email).trim().toLowerCase(),
          salt,
          hash,
          createdAt: new Date().toISOString(),
        });
        const token = createSignedToken(String(email).trim().toLowerCase(), TOKEN_SECRET);
        return sendJson(res, 200, { ok: true, token, email: String(email).trim().toLowerCase() });
      }

      if (pathname === "/api/admin/settings" && req.method === "POST") {
        const body = await readBody(req);
        const existing = readJson(SETTINGS_PATH, {});
        const updated = {
          webhookUrl:
            body.webhookUrl !== undefined ? String(body.webhookUrl).trim() : existing.webhookUrl || "",
          ollamaModel:
            body.ollamaModel !== undefined ? String(body.ollamaModel).trim() : existing.ollamaModel || "",
          geminiApiKey:
            body.geminiApiKey !== undefined && String(body.geminiApiKey).trim()
              ? String(body.geminiApiKey).trim()
              : existing.geminiApiKey || "",
          rapidApiKey:
            body.rapidApiKey !== undefined && String(body.rapidApiKey).trim()
              ? String(body.rapidApiKey).trim()
              : existing.rapidApiKey || "",
        };
        writeJson(SETTINGS_PATH, updated);
        return sendJson(res, 200, {
          ok: true,
          webhookUrl: updated.webhookUrl,
          ollamaModel: updated.ollamaModel,
          hasGeminiKey: Boolean(updated.geminiApiKey),
          hasRapidApiKey: Boolean(updated.rapidApiKey),
        });
      }

      if (pathname === "/api/admin/dispatches" && req.method === "GET") {
        const dispatches = readJson(DISPATCHES_PATH, []);
        return sendJson(res, 200, { dispatches });
      }

      if (pathname === "/api/admin/dispatch" && req.method === "POST") {
        const { resumeId, jobId, company, jobTitle, jobUrl, recipientEmail, method, coverNote } =
          await readBody(req);

        const resumes = readJson(RESUMES_PATH, []);
        const resume = resumes.find((r) => r.id === resumeId);
        if (!resume) {
          return sendJson(res, 404, { error: "Candidate resume not found" });
        }

        let deliveryStatus = "Prepared";
        let deliveryDetail = "";

        if (method === "webhook") {
          const settings = readJson(SETTINGS_PATH, { webhookUrl: "" });
          if (!settings.webhookUrl) {
            return sendJson(res, 400, {
              error: "No Email/Outreach Webhook URL configured in Admin Settings.",
            });
          }
          const hookRes = await fetch(settings.webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              to: recipientEmail || null,
              company,
              jobTitle,
              jobUrl,
              coverNote,
              candidate: resume,
            }),
          });
          if (!hookRes.ok) {
            return sendJson(res, 502, {
              error: `Webhook returned HTTP ${hookRes.status}`,
            });
          }
          deliveryStatus = "Dispatched via Webhook";
          deliveryDetail = `Delivered payload to configured webhook (${hookRes.status})`;
        } else if (method === "portal") {
          deliveryStatus = "Opened Company Portal";
          deliveryDetail = jobUrl || "";
        } else if (method === "mailto") {
          deliveryStatus = "Prepared Email Draft";
          deliveryDetail = recipientEmail || "Recruiter email";
        }

        const dispatches = readJson(DISPATCHES_PATH, []);
        const logEntry = {
          id: `disp-${crypto.randomUUID().slice(0, 8)}`,
          timestamp: new Date().toISOString(),
          adminEmail: session.email,
          resumeId: resume.id,
          candidateName: resume.personalData?.name,
          candidateEmail: resume.personalData?.email,
          jobId,
          company,
          jobTitle,
          jobUrl,
          recipientEmail: recipientEmail || "",
          method,
          deliveryStatus,
          deliveryDetail,
        };
        dispatches.unshift(logEntry);
        writeJson(DISPATCHES_PATH, dispatches);
        return sendJson(res, 200, { ok: true, dispatch: logEntry });
      }
    }

    return sendJson(res, 404, { error: "Not found" });
  } catch (err) {
    return sendJson(res, 500, { error: err.message || "Server error" });
  }
});

server.listen(PORT, () => {
  console.log(`IMUHB Admin & Job Matching API listening on http://localhost:${PORT}`);
});
