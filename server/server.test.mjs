import assert from "node:assert/strict";
import { hashPassword, verifyPassword, createSignedToken, verifySignedToken } from "./auth.mjs";
import { extractJobSkills, scoreResumeAgainstJob } from "./jobMatcher.mjs";
import { auditAtsCompliance, tailorResumeWithAI } from "./atsOptimizer.mjs";

const { salt, hash } = hashPassword("StrongPass!123");
assert.equal(verifyPassword("StrongPass!123", salt, hash), true);
assert.equal(verifyPassword("WrongPass", salt, hash), false);

const secret = "test-secret-key";
const token = createSignedToken("admin@imuhb.dev", secret);
const decoded = verifySignedToken(token, secret);
assert.equal(decoded?.email, "admin@imuhb.dev");
assert.equal(decoded?.role, "admin");
assert.equal(verifySignedToken(token, "wrong-secret"), null);

const job = {
  title: "Senior React & Node.js Engineer",
  company: "Acme Tech",
  tags: ["React", "TypeScript"],
  description: "Looking for an engineer skilled in React, Node.js, PostgreSQL, and Docker.",
};
const skills = extractJobSkills(job);
assert.ok(skills.includes("react"));
assert.ok(skills.includes("node.js"));
assert.ok(skills.includes("postgresql"));

const resume = {
  currentTheme: "Theme2",
  personalData: {
    name: "Pranali Gadale",
    email: "pranali@example.com",
    phone: "+91 98765 43210",
    profile: "Full-Stack React & Node.js Developer",
    summary: "Built scalable React and PostgreSQL web apps.",
    skill: "Python, React, TypeScript, Node.js, PostgreSQL, Docker",
  },
  workData: {
    workTitles: { wTitle1: "Software Engineer" },
    workDesc: { wDescription1: "built merchant dashboard, optimized queries" },
  },
  projectData: {
    projectTitles: { pTitle1: "IMUHB" },
    projectDesc: { pDescription1: "created resume generator" },
  },
};

const scored = scoreResumeAgainstJob(resume, job);
assert.ok(scored.matchScore >= 75, `Expected high matchScore, got ${scored.matchScore}`);
assert.ok(scored.matchedSkills.includes("react"));

const beforeAudit = auditAtsCompliance(resume, job);
assert.equal(beforeAudit.isAtsSafeTemplate, false);

const tailored = await tailorResumeWithAI(resume, job, {});
assert.equal(tailored.tailoredResume.currentTheme, "Theme1");
assert.equal(tailored.atsAfter.isAtsSafeTemplate, true);
assert.ok(tailored.atsAfter.atsScore >= beforeAudit.atsScore);
assert.ok(tailored.tailoredResume.personalData.summary.includes("Acme Tech"));

console.log("server unit checks passed:", {
  skills,
  matchScore: scored.matchScore,
  atsBefore: beforeAudit.atsScore,
  atsAfter: tailored.atsAfter.atsScore,
});
