const KNOWN_TECH_KEYWORDS = [
  "javascript", "typescript", "react", "next.js", "node.js", "node", "express",
  "python", "django", "flask", "fastapi", "java", "spring", "c++", "c#", ".net",
  "go", "golang", "rust", "php", "laravel", "ruby", "rails", "sql", "postgresql",
  "mysql", "mongodb", "redis", "graphql", "rest", "docker", "kubernetes", "aws",
  "azure", "gcp", "terraform", "linux", "git", "ci/cd", "github actions", "figma",
  "ui/ux", "tailwind", "chakra", "html", "css", "sass", "machine learning",
  "pytorch", "tensorflow", "scikit-learn", "pandas", "power bi", "tableau",
  "excel", "data analysis", "product management", "agile", "scrum", "qa",
  "playwright", "jest", "cybersecurity", "siem", "splunk", "devops", "sre",
  "marketing", "seo", "sales", "finance", "accounting", "cloud", "business analysis",
  "communication", "recruitment", "operations", "customer success"
];

export function normalizeSkillList(skillStr) {
  return (skillStr || "")
    .split(/[,;\n/|]+/)
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length >= 2);
}

export function extractJobSkills(job) {
  const tagSkills = Array.isArray(job.tags)
    ? job.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean)
    : [];

  const text = `${job.title || ""} ${job.description || ""}`.toLowerCase();
  const detected = KNOWN_TECH_KEYWORDS.filter((kw) => {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(text);
  });

  return Array.from(new Set([...tagSkills, ...detected]));
}

export function scoreResumeAgainstJob(resume, job) {
  const resumeSkills = normalizeSkillList(resume?.personalData?.skill);
  const jobSkills = extractJobSkills(job);
  const roleText = `${resume?.personalData?.profile || ""} ${resume?.personalData?.summary || ""}`.toLowerCase();
  const jobTitleWords = (job.title || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 3);

  const matchedSkills = [];
  const missingSkills = [];

  jobSkills.forEach((jsk) => {
    const isMatched = resumeSkills.some(
      (rsk) => rsk === jsk || rsk.includes(jsk) || jsk.includes(rsk)
    );
    if (isMatched) {
      matchedSkills.push(jsk);
    } else {
      missingSkills.push(jsk);
    }
  });

  const titleOverlap = jobTitleWords.filter((w) => roleText.includes(w)).length;
  const skillRatio = jobSkills.length > 0 ? matchedSkills.length / jobSkills.length : 0;
  const titleBonus = Math.min(20, titleOverlap * 8);
  const rawScore = Math.round(skillRatio * 80 + titleBonus);
  const matchScore = Math.min(99, Math.max(matchedSkills.length > 0 ? 25 : 5, rawScore));

  return {
    matchScore,
    matchedSkills: matchedSkills.slice(0, 10),
    missingSkills: missingSkills.slice(0, 6),
    jobSkills,
  };
}

function stripHtml(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function fetchLiveTrendingJobs(options = {}) {
  const jobs = [];
  const headers = { "User-Agent": "IMUHB-Admin-Job-Fetcher" };

  const requests = [
    fetch("https://www.arbeitnow.com/api/job-board-api", { headers }),
    fetch("https://remotive.com/api/remote-jobs?limit=30", { headers }),
    fetch("https://jobicy.com/api/v2/remote-jobs?count=20", { headers }),
    fetch("https://himalayas.app/jobs/api?limit=25", { headers }),
  ];

  // Optional official JSearch (RapidAPI) aggregator for LinkedIn/Naukri/Indeed listings when key is provided
  if (options.rapidApiKey) {
    const query = encodeURIComponent(options.jsearchQuery || "software developer OR data analyst in India");
    requests.push(
      fetch(`https://jsearch.p.rapidapi.com/search?query=${query}&num_pages=1`, {
        headers: {
          "X-RapidAPI-Key": options.rapidApiKey,
          "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
        },
      })
    );
  }

  const results = await Promise.allSettled(requests);

  // 0: Arbeitnow
  if (results[0].status === "fulfilled" && results[0].value.ok) {
    try {
      const json = await results[0].value.json();
      (json.data || []).slice(0, 35).forEach((item, idx) => {
        const normalized = {
          id: `arbeit-${item.slug || idx}`,
          title: item.title || "Open Role",
          company: item.company_name || "Company",
          location: item.location || (item.remote ? "Remote" : "On-site"),
          remote: Boolean(item.remote),
          tags: Array.isArray(item.tags) ? item.tags : [],
          url: item.url,
          source: "Arbeitnow",
          postedAt: item.created_at
            ? new Date(item.created_at * 1000).toISOString().slice(0, 10)
            : new Date().toISOString().slice(0, 10),
          description: stripHtml(item.description).slice(0, 320),
        };
        normalized.extractedSkills = extractJobSkills(normalized);
        jobs.push(normalized);
      });
    } catch {
      // Ignore parse error
    }
  }

  // 1: Remotive
  if (results[1].status === "fulfilled" && results[1].value.ok) {
    try {
      const json = await results[1].value.json();
      (json.jobs || []).slice(0, 30).forEach((item) => {
        const normalized = {
          id: `remotive-${item.id}`,
          title: item.title || "Remote Role",
          company: item.company_name || "Company",
          location: item.candidate_required_location || "Remote",
          remote: true,
          tags: Array.isArray(item.tags) ? item.tags : [item.category].filter(Boolean),
          url: item.url,
          source: "Remotive",
          postedAt: (item.publication_date || "").slice(0, 10) || new Date().toISOString().slice(0, 10),
          description: stripHtml(item.description).slice(0, 320),
        };
        normalized.extractedSkills = extractJobSkills(normalized);
        jobs.push(normalized);
      });
    } catch {
      // Ignore parse error
    }
  }

  // 2: Jobicy
  if (results[2].status === "fulfilled" && results[2].value.ok) {
    try {
      const json = await results[2].value.json();
      (json.jobs || []).slice(0, 20).forEach((item) => {
        const normalized = {
          id: `jobicy-${item.id}`,
          title: item.jobTitle || "Remote Role",
          company: item.companyName || "Company",
          location: item.jobGeo || "Remote",
          remote: true,
          tags: Array.isArray(item.jobIndustry) ? item.jobIndustry : [],
          url: item.url,
          source: "Jobicy",
          postedAt: (item.pubDate || "").slice(0, 10) || new Date().toISOString().slice(0, 10),
          description: stripHtml(item.jobExcerpt || item.jobDescription || "").slice(0, 320),
        };
        normalized.extractedSkills = extractJobSkills(normalized);
        jobs.push(normalized);
      });
    } catch {
      // Ignore parse error
    }
  }

  // 3: Himalayas
  if (results[3].status === "fulfilled" && results[3].value.ok) {
    try {
      const json = await results[3].value.json();
      (json.jobs || []).slice(0, 25).forEach((item, idx) => {
        const cats = (item.categories || []).map((c) => c.replace(/-/g, " "));
        const normalized = {
          id: `himalayas-${idx}-${encodeURIComponent(item.title || "").slice(0, 12)}`,
          title: item.title || "Open Role",
          company: item.companyName || "Company",
          location: (item.locationRestrictions || []).join(", ") || "Remote",
          remote: true,
          tags: cats,
          url: item.applicationLink || item.guid,
          source: "Himalayas",
          postedAt: item.pubDate
            ? new Date(item.pubDate * 1000).toISOString().slice(0, 10)
            : new Date().toISOString().slice(0, 10),
          description: stripHtml(item.excerpt || item.description || "").slice(0, 320),
        };
        normalized.extractedSkills = extractJobSkills(normalized);
        jobs.push(normalized);
      });
    } catch {
      // Ignore parse error
    }
  }

  // 4: Optional JSearch Aggregator (LinkedIn / Naukri / Indeed via sanctioned RapidAPI)
  if (options.rapidApiKey && results[4]?.status === "fulfilled" && results[4].value.ok) {
    try {
      const json = await results[4].value.json();
      (json.data || []).slice(0, 20).forEach((item) => {
        const normalized = {
          id: `jsearch-${item.job_id}`,
          title: item.job_title || "Role",
          company: item.employer_name || "Company",
          location: [item.job_city, item.job_country].filter(Boolean).join(", ") || "Remote",
          remote: Boolean(item.job_is_remote),
          tags: item.job_required_skills || [],
          url: item.job_apply_link,
          source: item.job_publisher || "JSearch",
          postedAt: (item.job_posted_at_datetime_utc || "").slice(0, 10) || new Date().toISOString().slice(0, 10),
          description: stripHtml(item.job_description || "").slice(0, 320),
        };
        normalized.extractedSkills = extractJobSkills(normalized);
        jobs.push(normalized);
      });
    } catch {
      // Ignore parse error
    }
  }

  return jobs;
}
