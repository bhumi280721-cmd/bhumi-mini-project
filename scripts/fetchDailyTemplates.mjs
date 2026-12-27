import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");
const FEED_PATH = path.join(PROJECT_ROOT, "public", "daily-templates.json");

const FORMAL_LAYOUTS = [
  { layoutVariant: "harvard-exec", fontFamily: "Georgia, serif", style: "Minimal", columns: 1 },
  { layoutVariant: "jakes-latex", fontFamily: "Inter, sans-serif", style: "Simple / ATS", columns: 1 },
  { layoutVariant: "ats-classic", fontFamily: "Inter, sans-serif", style: "Simple / ATS", columns: 1 },
  { layoutVariant: "swiss-minimal", fontFamily: "Georgia, serif", style: "Minimal", columns: 2 },
  { layoutVariant: "timeline", fontFamily: "Inter, sans-serif", style: "Simple / ATS", columns: 1 },
  { layoutVariant: "sidebar-left-dark", fontFamily: "Inter, sans-serif", style: "Modern", columns: 2 },
];

const FORMAL_COLORS = ["#1a365d", "#2d3748", "#2b6cb0", "#276749", "#319795", "#9b2c2c"];

function toTitleCase(slug) {
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function classifySource(repo) {
  const hay = `${repo.name} ${repo.description || ""} ${repo.language || ""}`.toLowerCase();
  if (hay.includes("tex") || hay.includes("latex") || hay.includes("overleaf")) return "Overleaf / LaTeX";
  if (hay.includes("harvard") || hay.includes("academic") || hay.includes("university")) {
    return "Harvard & Top Universities";
  }
  if (hay.includes("zety")) return "Zety Style";
  if (hay.includes("flowcv") || hay.includes("novoresume")) return "Novorésumé & FlowCV";
  return "Google Docs & Classic ATS";
}

function readExistingFeed() {
  try {
    const raw = fs.readFileSync(FEED_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      lastUpdated: parsed.lastUpdated || null,
      templates: Array.isArray(parsed.templates) ? parsed.templates : [],
    };
  } catch {
    return { lastUpdated: null, templates: [] };
  }
}

async function fetchFormalTemplatesFromWeb(maxNew = 6) {
  const queries = [
    "resume template latex",
    "cv template formal ats",
    "resume-template typst",
  ];
  const allRepos = [];
  for (const q of queries) {
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=15`;
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "IMUHB-Resume-Builder-Daily-Fetcher",
      },
    });
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data.items)) {
        allRepos.push(...data.items);
      }
    }
    if (allRepos.length >= 20) break;
  }

  if (allRepos.length === 0) {
    throw new Error("No repositories returned from GitHub search API");
  }

  const repos = allRepos;
  const existing = readExistingFeed();
  const existingNames = new Set(existing.templates.map((t) => t.name.toLowerCase()));
  const existingUrls = new Set(existing.templates.map((t) => (t.sourceUrl || "").toLowerCase()));

  const today = new Date().toISOString().slice(0, 10);
  const newlyAdded = [];

  for (let i = 0; i < repos.length && newlyAdded.length < maxNew; i++) {
    const repo = repos[i];
    if (!repo.name || repo.archived) continue;

    const cleanName = toTitleCase(repo.name);
    const repoUrl = (repo.html_url || "").toLowerCase();
    if (existingNames.has(cleanName.toLowerCase()) || (repoUrl && existingUrls.has(repoUrl))) {
      continue;
    }

    const layout = FORMAL_LAYOUTS[(existing.templates.length + newlyAdded.length) % FORMAL_LAYOUTS.length];
    const defaultColor = FORMAL_COLORS[(existing.templates.length + newlyAdded.length) % FORMAL_COLORS.length];
    const source = classifySource(repo);

    const entry = {
      id: `web-${today}-${existing.templates.length + newlyAdded.length + 1}`,
      name: cleanName,
      source,
      style: layout.style,
      columns: layout.columns,
      hasPhoto: false,
      experienceLevel: i % 2 === 0 ? "Experienced" : "Fresher / Entry-Level",
      recommendedTag: layout.columns === 1 ? "Single Column" : "Two Column",
      defaultColor,
      layoutVariant: layout.layoutVariant,
      fontFamily: layout.fontFamily,
      personaIndex: (existing.templates.length + newlyAdded.length) % 12,
      sourceUrl: repo.html_url,
      fetchedAt: today,
      isDailyNew: true,
      description: "",
    };

    existingNames.add(cleanName.toLowerCase());
    if (repoUrl) existingUrls.add(repoUrl);
    newlyAdded.push(entry);
  }

  const updatedFeed = {
    lastUpdated: new Date().toISOString(),
    templates: [...newlyAdded, ...existing.templates],
  };

  fs.mkdirSync(path.dirname(FEED_PATH), { recursive: true });
  fs.writeFileSync(FEED_PATH, JSON.stringify(updatedFeed, null, 2));

  console.log(
    JSON.stringify({
      addedCount: newlyAdded.length,
      totalDynamicTemplates: updatedFeed.templates.length,
      addedNames: newlyAdded.map((t) => t.name),
      lastUpdated: updatedFeed.lastUpdated,
    })
  );
}

fetchFormalTemplatesFromWeb().catch((err) => {
  console.error("Failed to fetch daily formal templates:", err.message);
  process.exit(1);
});
