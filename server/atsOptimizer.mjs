import { extractJobSkills, normalizeSkillList, scoreResumeAgainstJob } from "./jobMatcher.mjs";

const ATS_SAFE_THEMES = new Set(["Theme1", "Theme3", "Theme6"]);

export function auditAtsCompliance(resume, targetJob = null) {
  const personal = resume?.personalData || {};
  const skills = normalizeSkillList(personal.skill);
  const issues = [];
  let score = 100;

  if (!personal.name || personal.name === "Your Name") {
    score -= 20;
    issues.push("Missing candidate full name");
  }
  if (!personal.email || personal.email === "Email Address") {
    score -= 15;
    issues.push("Missing contact email");
  }
  if (!personal.phone || personal.phone === "Phone Number") {
    score -= 10;
    issues.push("Missing phone number");
  }
  if (!personal.summary || personal.summary.length < 40 || personal.summary.includes("Lorem ipsum")) {
    score -= 15;
    issues.push("Summary needs tailored ATS-friendly phrasing");
  }
  if (skills.length < 5) {
    score -= 15;
    issues.push("Add at least 5 structured technical/domain skills");
  }

  const currentTheme = resume?.currentTheme || "Theme1";
  const isSingleColumnAts =
    ATS_SAFE_THEMES.has(currentTheme) || String(currentTheme).startsWith("web-");
  if (!isSingleColumnAts) {
    score -= 15;
    issues.push("Multi-column/photo template can reduce ATS parser accuracy (recommend ATS Classic 1-column)");
  }

  let jobMatch = null;
  if (targetJob) {
    jobMatch = scoreResumeAgainstJob(resume, targetJob);
    if (jobMatch.matchedSkills.length === 0) {
      score -= 10;
      issues.push(`No direct keyword overlap detected for ${targetJob.company} (${targetJob.title})`);
    }
  }

  return {
    atsScore: Math.max(15, Math.min(100, score)),
    isAtsSafeTemplate: isSingleColumnAts,
    issues,
    jobMatch,
  };
}

function polishBulletLines(descMap = {}, matchedKeywords = []) {
  const next = {};
  Object.entries(descMap).forEach(([key, val]) => {
    if (!val) {
      next[key] = "";
      return;
    }
    const items = String(val)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((line) => {
        if (/^(built|developed|designed|engineered|implemented|created|led|optimized|automated|managed|analyzed|delivered|reduced|improved|deployed|architected)/i.test(line)) {
          return line;
        }
        return line.charAt(0).toUpperCase() + line.slice(1);
      });

    if (matchedKeywords.length > 0 && items.length > 0) {
      const hasKw = items.some((l) =>
        matchedKeywords.some((kw) => l.toLowerCase().includes(kw.toLowerCase()))
      );
      if (!hasKw) {
        items.push(`Applied relevant skills: ${matchedKeywords.slice(0, 4).join(", ")}`);
      }
    }
    next[key] = items.join(", ");
  });
  return next;
}

function buildDeterministicAtsResume(resume, targetJob = null) {
  const originalSkills = (resume?.personalData?.skill || "")
    .split(/[,;\n/|]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  let prioritizedSkills = originalSkills;
  let matchedKeywords = [];

  if (targetJob) {
    const jobSkills = extractJobSkills(targetJob);
    const matched = [];
    const remaining = [];
    originalSkills.forEach((sk) => {
      const lower = sk.toLowerCase();
      if (jobSkills.some((jsk) => lower === jsk || lower.includes(jsk) || jsk.includes(lower))) {
        matched.push(sk);
        matchedKeywords.push(sk);
      } else {
        remaining.push(sk);
      }
    });
    prioritizedSkills = [...matched, ...remaining];
  }

  const baseRole = (resume?.personalData?.profile || "Software Professional").split("|")[0].trim();
  const topSkillsPhrase = prioritizedSkills.slice(0, 6).join(", ");
  const existingSummary =
    resume?.personalData?.summary && !resume.personalData.summary.includes("Lorem ipsum")
      ? resume.personalData.summary.trim()
      : "";

  const tailoredSummary = targetJob
    ? `${baseRole} targeting ${targetJob.title} at ${targetJob.company}. Core competencies in ${
        topSkillsPhrase || "software delivery and analytical problem-solving"
      }.${existingSummary ? ` ${existingSummary}` : ""}`
    : existingSummary ||
      `Results-driven ${baseRole} with proven experience in ${
        topSkillsPhrase || "modern tools and collaborative delivery"
      }.`;

  const tailoredResume = {
    ...resume,
    currentTheme: "Theme1", // Enforce clean 1-column ATS-safe template
    accentColor: "#1a365d",
    personalData: {
      ...resume.personalData,
      summary: tailoredSummary.replace(/\s+/g, " ").trim(),
      skill: prioritizedSkills.join(", "),
    },
    workData: {
      ...resume.workData,
      workDesc: polishBulletLines(resume?.workData?.workDesc, matchedKeywords),
    },
    projectData: {
      ...resume.projectData,
      projectDesc: polishBulletLines(resume?.projectData?.projectDesc, []),
    },
    atsOptimizedAt: new Date().toISOString(),
    tailoredForCompany: targetJob ? `${targetJob.company} — ${targetJob.title}` : "General ATS Standard",
  };

  return {
    tailoredResume,
    matchedKeywords,
    aiUsed: false,
    provider: "Built-in ATS Engine",
  };
}

async function callGeminiRewrite(prompt, apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.3 },
    }),
  });
  if (!res.ok) throw new Error(`Gemini API HTTP ${res.status}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty Gemini response");
  return JSON.parse(text);
}

async function callOllamaRewrite(prompt, model) {
  const res = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      format: "json",
      stream: false,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) throw new Error(`Ollama HTTP ${res.status}`);
  const data = await res.json();
  const text = data?.message?.content;
  if (!text) throw new Error("Empty Ollama response");
  return JSON.parse(text);
}

export async function tailorResumeWithAI(resume, targetJob = null, aiConfig = {}) {
  const beforeAudit = auditAtsCompliance(resume, targetJob);
  const deterministic = buildDeterministicAtsResume(resume, targetJob);

  const hasGemini = Boolean(aiConfig.geminiApiKey);
  const hasOllama = Boolean(aiConfig.ollamaModel);

  if (hasGemini || hasOllama) {
    const prompt = `You are an ATS resume optimizer. Rewrite ONLY the summary and polish existing bullet points for ATS clarity and keyword alignment WITHOUT inventing any new skills, companies, job titles, degrees, or fabricated metrics.
Target Job: ${targetJob ? `${targetJob.title} at ${targetJob.company} (${targetJob.description})` : "General ATS-friendly professional resume"}
Candidate JSON:
${JSON.stringify({
  profile: resume.personalData?.profile,
  summary: resume.personalData?.summary,
  skill: resume.personalData?.skill,
  workDesc: resume.workData?.workDesc,
  projectDesc: resume.projectData?.projectDesc,
})}

Return strict JSON with keys:
{
  "summary": "2-3 sentence ATS-friendly summary",
  "skill": "comma-separated reordered list using ONLY candidate's existing skills",
  "workDesc": { same keys as input workDesc, each comma-separated concise action-verb bullets },
  "projectDesc": { same keys as input projectDesc, each comma-separated concise action-verb bullets },
  "coverNote": "short 4-line email pitch tailored to the company"
}`;

    try {
      const aiResult = hasGemini
        ? await callGeminiRewrite(prompt, aiConfig.geminiApiKey)
        : await callOllamaRewrite(prompt, aiConfig.ollamaModel);

      if (aiResult?.summary) {
        deterministic.tailoredResume.personalData.summary = aiResult.summary;
      }
      if (aiResult?.skill) {
        deterministic.tailoredResume.personalData.skill = aiResult.skill;
      }
      if (aiResult?.workDesc && typeof aiResult.workDesc === "object") {
        deterministic.tailoredResume.workData.workDesc = {
          ...deterministic.tailoredResume.workData.workDesc,
          ...aiResult.workDesc,
        };
      }
      if (aiResult?.projectDesc && typeof aiResult.projectDesc === "object") {
        deterministic.tailoredResume.projectData.projectDesc = {
          ...deterministic.tailoredResume.projectData.projectDesc,
          ...aiResult.projectDesc,
        };
      }
      deterministic.aiUsed = true;
      deterministic.provider = hasGemini ? "Gemini 2.5 Flash" : `Ollama (${aiConfig.ollamaModel})`;
      deterministic.coverNote = aiResult.coverNote || "";
    } catch {
      // Fall back cleanly to deterministic ATS engine
    }
  }

  const afterAudit = auditAtsCompliance(deterministic.tailoredResume, targetJob);
  return {
    ...deterministic,
    atsBefore: beforeAudit,
    atsAfter: afterAudit,
  };
}
