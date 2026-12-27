export const SECTION_LIST = [
  { id: "personal", shortTitle: "Personal", title: "SECTION 1 – Personal Information" },
  { id: "career", shortTitle: "Career", title: "SECTION 2 – Career Profile & Summary" },
  { id: "education", shortTitle: "Education", title: "SECTION 3 – Educational Qualifications" },
  { id: "skills", shortTitle: "Skills", title: "SECTION 4 – Technical & Soft Skills" },
  { id: "projects", shortTitle: "Projects", title: "SECTION 5 – Projects" },
  { id: "experience", shortTitle: "Experience", title: "SECTION 6 – Internship & Work Experience" },
  { id: "extras", shortTitle: "Achievements", title: "SECTION 7 – Certifications, Awards & Activities" },
  { id: "design", shortTitle: "Design", title: "SECTION 8 – Languages, Additional Info & Template" },
];

export const TEMPLATE_OPTIONS = [
  {
    id: "Theme1",
    name: "ATS Classic",
    subtitle: "1 Column • No Photo — Simple and ATS-friendly for placements and freshers",
    tag: "Recommended",
  },
  {
    id: "Theme2",
    name: "Modern Split",
    subtitle: "2 Columns • With Photo — Contemporary layout with headshot and contact sidebar",
    tag: "With Photo",
  },
  {
    id: "Theme3",
    name: "Minimal Serif",
    subtitle: "1 Column • No Photo — Clean and elegant serif layout for experienced roles",
    tag: "Minimal",
  },
  {
    id: "Theme4",
    name: "Creative Grid",
    subtitle: "2 Columns • No Photo — Visual and colorful quadrant grid layout",
    tag: "Creative",
  },
  {
    id: "Theme5",
    name: "Cascade Sidebar",
    subtitle: "2 Columns • With Photo — Zety-style colored left sidebar with timeline",
    tag: "Popular",
  },
  {
    id: "Theme6",
    name: "Crisp Timeline",
    subtitle: "1 Column • No Photo — Modern header band with crisp timeline dividers",
    tag: "1-Column ATS",
  },
];

export const emptyEducation = () => ({
  level: "Bachelor's Degree",
  degree: "",
  specialization: "",
  institution: "",
  location: "",
  startYear: "",
  passingYear: "",
  score: "",
  status: "Pursuing",
  achievements: "",
});

export const emptyProject = () => ({
  title: "",
  projectType: "Individual",
  teamSize: "",
  role: "",
  problemSolved: "",
  description: "",
  technologies: "",
  contributions: "",
  challenges: "",
  outcome: "",
  liveUrl: "",
  githubUrl: "",
});

export const emptyExperience = () => ({
  company: "",
  designation: "",
  employmentType: "Internship",
  joiningDate: "",
  endDate: "",
  ongoing: false,
  responsibilities: "",
  technologies: "",
  contributions: "",
  measurableResults: "",
  companyUrl: "",
  hasCertificate: false,
});

export const emptyCertification = () => ({
  name: "",
  issuer: "",
  date: "",
  skills: "",
  credentialId: "",
  verificationUrl: "",
});

export const emptyAchievement = () => ({
  title: "",
  organization: "",
  year: "",
  rank: "",
  description: "",
});

export const emptyLanguage = () => ({
  language: "",
  proficiency: "Professional",
  abilities: ["Speak", "Read", "Write"],
});

export const INITIAL_QUESTIONNAIRE_STATE = {
  // Section 1: Personal Information
  fullName: "",
  professionalTitle: "",
  email: "",
  phone: "",
  city: "",
  state: "",
  country: "",
  linkedin: "",
  github: "",
  portfolio: "",
  otherLinks: "",
  showOptionalPersonal: false,
  dob: "",
  gender: "",
  nationality: "",
  address: "",
  profileImage: "https://www.w3schools.com/howto/img_avatar.png",

  // Section 2: Career Profile
  jobType: "Full-time",
  preferredRole: "",
  experienceLevel: "Fresher",
  yearsOfExperience: "0 (Fresher)",
  strongestSkills: "",
  careerInterests: "",
  suitability: "",
  shortTermGoals: "",
  longTermGoals: "",
  summary: "",

  // Section 3: Educational Qualifications
  educations: [emptyEducation()],

  // Section 4: Skills
  technicalSkillsSummary: "",
  programmingLanguages: "",
  frameworks: "",
  databases: "",
  tools: "",
  operatingSystems: "",
  cloudPlatforms: "",
  analyticsTools: "",
  domains: [],
  softSkills: [],
  otherSoftSkills: "",

  // Section 5: Projects
  skipProjects: false,
  projects: [emptyProject()],

  // Section 6: Internship / Work Experience
  hasExperience: "No",
  experiences: [emptyExperience()],

  // Section 7: Certifications, Achievements, Activities & Research
  certifications: [emptyCertification()],
  achievements: [emptyAchievement()],
  activities: [],
  extracurricularDetails: "",
  hasPublications: false,
  paperTitle: "",
  journal: "",
  pubYear: "",
  doiLink: "",
  authorRole: "Primary Author",

  // Section 8: Languages, Additional Info & Resume Design
  languages: [emptyLanguage()],
  willingToRelocate: false,
  openToRemote: false,
  immediateJoining: false,
  drivingLicence: false,
  preferredLocation: "",
  noticePeriod: "",
  memberships: "",
  selectedTemplate: "Theme1",
};

export const DOMAIN_OPTIONS = [
  "Web Development",
  "Mobile App Development",
  "Data Science & Analytics",
  "Machine Learning / AI",
  "Cloud & DevOps",
  "Cybersecurity",
  "UI/UX Design",
  "Embedded Systems / IoT",
];

export const SOFT_SKILL_OPTIONS = [
  "Communication",
  "Teamwork & Collaboration",
  "Leadership",
  "Problem-Solving",
  "Time Management",
  "Adaptability",
];

export const ACTIVITY_OPTIONS = [
  "Club / Student Organization Member",
  "NCC / NSS",
  "Event Organizing",
  "Leadership Position (President / Lead / Coordinator)",
  "Sports & Athletics",
  "Social Volunteering",
  "Cultural Activities",
];

export function buildSummaryFromAnswers(form) {
  const role = (form.preferredRole || form.professionalTitle || "Aspiring Professional").trim();
  const expText =
    form.experienceLevel === "Fresher" || form.experienceLevel === "Student"
      ? "Motivated fresher"
      : `${form.experienceLevel} professional`;

  const skillsList = combineTechnicalSkills(form).slice(0, 6);
  const skillsPhrase = skillsList.length > 0 ? ` with hands-on skills in ${skillsList.join(", ")}` : "";
  const interestsPhrase = form.careerInterests.trim()
    ? ` Passionate about ${form.careerInterests.trim().replace(/\.$/, "")}.`
    : "";
  const suitabilityPhrase = form.suitability.trim()
    ? ` ${form.suitability.trim().replace(/\.$/, "")}.`
    : "";
  const goalPhrase = form.shortTermGoals.trim()
    ? ` Seeking a ${role} opportunity to ${form.shortTermGoals.trim().replace(/\.$/, "").toLowerCase()}.`
    : ` Seeking a ${role} opportunity to contribute to impactful projects and grow with the team.`;

  return `${expText} targeting a ${role} role${skillsPhrase}.${interestsPhrase}${suitabilityPhrase}${goalPhrase}`.replace(/\s+/g, " ").trim();
}

export function formatProjectSummary(proj) {
  const parts = [];
  if (proj.problemSolved.trim()) parts.push(`Addressed ${proj.problemSolved.trim().replace(/\.$/, "")}`);
  if (proj.description.trim()) parts.push(proj.description.trim().replace(/\.$/, ""));
  if (proj.contributions.trim()) parts.push(`Key contributions: ${proj.contributions.trim().replace(/\.$/, "")}`);
  if (proj.technologies.trim()) parts.push(`Tech stack: ${proj.technologies.trim()}`);
  if (proj.outcome.trim()) parts.push(`Outcome: ${proj.outcome.trim().replace(/\.$/, "")}`);
  if (proj.githubUrl.trim()) parts.push(`GitHub: ${proj.githubUrl.trim()}`);
  if (proj.liveUrl.trim()) parts.push(`Live: ${proj.liveUrl.trim()}`);
  return parts.join(", ");
}

export function combineTechnicalSkills(form) {
  const rawChunks = [
    form.technicalSkillsSummary,
    form.programmingLanguages,
    form.frameworks,
    form.databases,
    form.tools,
    form.cloudPlatforms,
    form.analyticsTools,
    form.operatingSystems,
    ...(form.domains || []),
  ];

  const seen = new Set();
  const result = [];
  rawChunks.forEach((chunk) => {
    if (!chunk || typeof chunk !== "string") return;
    chunk
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((item) => {
        const key = item.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          result.push(item);
        }
      });
  });
  return result;
}

export function validateSection(sectionIndex, form) {
  const errors = {};

  if (sectionIndex === 0) {
    if (!form.fullName.trim()) errors.fullName = "This is a required question";
    if (!form.professionalTitle.trim()) errors.professionalTitle = "This is a required question";
    if (!form.email.trim()) {
      errors.email = "This is a required question";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address";
    }
    if (!form.phone.trim()) errors.phone = "This is a required question";
  }

  if (sectionIndex === 1) {
    if (!(form.preferredRole || form.professionalTitle).trim()) {
      errors.preferredRole = "This is a required question";
    }
    if (!form.experienceLevel) errors.experienceLevel = "This is a required question";
  }

  if (sectionIndex === 2) {
    form.educations.forEach((edu, idx) => {
      if (!edu.level.trim()) errors[`edu_${idx}_level`] = "Required";
      if (!edu.degree.trim() && idx === 0) errors[`edu_${idx}_degree`] = "Degree / Course name is required";
      if (!edu.institution.trim()) errors[`edu_${idx}_institution`] = "College / University name is required";
      if (!edu.passingYear.trim()) errors[`edu_${idx}_passingYear`] = "Passing year is required";
      if (!edu.score.trim()) errors[`edu_${idx}_score`] = "CGPA / Percentage is required";
    });
  }

  if (sectionIndex === 3) {
    const combined = combineTechnicalSkills(form);
    if (combined.length === 0) {
      errors.technicalSkillsSummary = "Please enter at least one technical skill";
    }
  }

  if (sectionIndex === 7) {
    if (!form.selectedTemplate) errors.selectedTemplate = "Please select a resume template";
  }

  return errors;
}

function sanitizeCommaText(text) {
  return (text || "").replace(/,/g, " -").trim();
}

export function mapQuestionnaireToThemeData(form) {
  const fullLocation = form.address.trim() || "";

  const combinedSkills = combineTechnicalSkills(form);
  const softSkills = [
    ...(form.softSkills || []),
    ...(form.otherSoftSkills ? form.otherSoftSkills.split(",").map((s) => s.trim()).filter(Boolean) : []),
  ];
  const allSkills = [...combinedSkills, ...softSkills];

  const finalSummary = form.summary.trim() || buildSummaryFromAnswers(form);

  // Education mapping
  const educationTitles = {};
  const educationDesc = {};
  const validEducations = form.educations.filter((e) => e.institution.trim() || e.degree.trim());
  if (validEducations.length === 0) {
    educationTitles.eTitle1 = "Education";
    educationDesc.eDescription1 = "Academic details";
  } else {
    validEducations.forEach((edu, idx) => {
      const i = idx + 1;
      const titleParts = [edu.degree || edu.level, edu.specialization].map((s) => s.trim()).filter(Boolean);
      educationTitles[`eTitle${i}`] = titleParts.join(" - ");

      const descItems = [
        `${edu.institution.trim()}${edu.location.trim() ? ` (${edu.location.trim()})` : ""}`,
        edu.startYear.trim() || edu.passingYear.trim()
          ? `${edu.startYear.trim() ? `${edu.startYear.trim()} - ` : ""}${edu.passingYear.trim()} (${edu.status})`
          : "",
        edu.score.trim() ? `Score: ${edu.score.trim()}` : "",
        edu.achievements.trim() ? sanitizeCommaText(edu.achievements) : "",
      ].filter(Boolean);
      educationDesc[`eDescription${i}`] = descItems.join(", ");
    });
  }

  // Projects mapping
  const projectTitles = {};
  const projectDesc = {};
  const validProjects = form.skipProjects
    ? []
    : form.projects.filter((p) => p.title.trim() || p.description.trim() || p.problemSolved.trim());

  const hasProjects = validProjects.length > 0;
  if (!hasProjects) {
    projectTitles.pTitle1 = "";
    projectDesc.pDescription1 = "";
  } else {
    validProjects.forEach((proj, idx) => {
      const i = idx + 1;
      const roleNote = proj.role.trim() ? ` (${proj.role.trim()})` : "";
      const typeNote = proj.projectType === "Team" && proj.teamSize.trim() ? ` [Team of ${proj.teamSize.trim()}]` : "";
      projectTitles[`pTitle${i}`] = `${proj.title.trim() || `Project ${i}`}${roleNote}${typeNote}`;

      const bullets = [
        proj.problemSolved.trim() ? sanitizeCommaText(proj.problemSolved) : "",
        proj.description.trim() ? sanitizeCommaText(proj.description) : "",
        proj.contributions.trim() ? `Contributions: ${sanitizeCommaText(proj.contributions)}` : "",
        proj.technologies.trim() ? `Technologies: ${proj.technologies.split(",").map((t) => t.trim()).filter(Boolean).join(" / ")}` : "",
        proj.outcome.trim() ? `Outcome: ${sanitizeCommaText(proj.outcome)}` : "",
        proj.githubUrl.trim() ? `GitHub: ${proj.githubUrl.trim()}` : "",
        proj.liveUrl.trim() ? `Live: ${proj.liveUrl.trim()}` : "",
      ].filter(Boolean);
      projectDesc[`pDescription${i}`] = bullets.join(", ");
    });
  }

  // Work Experience mapping
  const workTitles = {};
  const workDesc = {};
  const validWork =
    form.hasExperience === "Yes"
      ? form.experiences.filter((w) => w.company.trim() || w.designation.trim())
      : [];

  const hasWork = validWork.length > 0;
  if (!hasWork) {
    workTitles.wTitle1 = "";
    workDesc.wDescription1 = "";
  } else {
    validWork.forEach((exp, idx) => {
      const i = idx + 1;
      const roleTitle = [exp.designation.trim(), exp.company.trim()].filter(Boolean).join(" at ");
      workTitles[`wTitle${i}`] = `${roleTitle || `Experience ${i}`} (${exp.employmentType})`;

      const dateRange =
        exp.joiningDate.trim() || exp.endDate.trim() || exp.ongoing
          ? `${exp.joiningDate.trim() || "Start"} - ${exp.ongoing ? "Present" : exp.endDate.trim() || "End"}`
          : "";

      const bullets = [
        dateRange,
        exp.responsibilities.trim() ? sanitizeCommaText(exp.responsibilities) : "",
        exp.contributions.trim() ? sanitizeCommaText(exp.contributions) : "",
        exp.technologies.trim() ? `Tools: ${exp.technologies.split(",").map((t) => t.trim()).filter(Boolean).join(" / ")}` : "",
        exp.measurableResults.trim() ? `Impact: ${sanitizeCommaText(exp.measurableResults)}` : "",
      ].filter(Boolean);
      workDesc[`wDescription${i}`] = bullets.join(", ");
    });
  }

  // Awards, Certifications, Activities, Publications & Languages mapping
  const awardItems = [];
  form.certifications
    .filter((c) => c.name.trim())
    .forEach((c) => {
      const detail = [c.name.trim(), c.issuer.trim(), c.date.trim()].filter(Boolean).join(" - ");
      awardItems.push(`Certification: ${sanitizeCommaText(detail)}`);
    });

  form.achievements
    .filter((a) => a.title.trim())
    .forEach((a) => {
      const detail = [a.title.trim(), a.rank.trim(), a.organization.trim(), a.year.trim()].filter(Boolean).join(" - ");
      awardItems.push(sanitizeCommaText(detail));
    });

  if (form.activities && form.activities.length > 0) {
    awardItems.push(`Activities: ${form.activities.map(sanitizeCommaText).join(" / ")}`);
  }
  if (form.extracurricularDetails.trim()) {
    awardItems.push(sanitizeCommaText(form.extracurricularDetails));
  }
  if (form.hasPublications && form.paperTitle.trim()) {
    const pubDetail = [form.paperTitle.trim(), form.journal.trim(), form.pubYear.trim(), form.authorRole].filter(Boolean).join(" - ");
    awardItems.push(`Publication: ${sanitizeCommaText(pubDetail)}`);
  }
  const validLanguages = form.languages.filter((l) => l.language.trim());
  if (validLanguages.length > 0) {
    awardItems.push(
      `Languages: ${validLanguages.map((l) => `${l.language.trim()} (${l.proficiency})`).join(" / ")}`
    );
  }

  const profileLinks = [
    form.preferredRole.trim() || form.professionalTitle.trim(),
    form.linkedin.trim() ? `LinkedIn: ${form.linkedin.trim()}` : "",
    form.github.trim() ? `GitHub: ${form.github.trim()}` : "",
    form.portfolio.trim() ? `Portfolio: ${form.portfolio.trim()}` : "",
  ].filter(Boolean);

  const mappedThemeData = {
    personalData: {
      profileImage: form.profileImage || "https://www.w3schools.com/howto/img_avatar.png",
      name: form.fullName.trim(),
      summary: finalSummary,
      profile: profileLinks.join(" | "),
      address: fullLocation,
      phone: form.phone.trim(),
      email: form.email.trim(),
      skill: allSkills.join(", "),
    },
    projectData: {
      projectTitles,
      projectDesc,
    },
    educationData: {
      educationTitles,
      educationDesc,
    },
    workData: {
      workTitles,
      workDesc,
    },
    awardData: {
      awards: awardItems.join(", "),
    },
  };

  return {
    themeData: mappedThemeData,
    currentTheme: form.selectedTemplate || "Theme1",
    checkProj: !hasProjects,
    checkWork: !hasWork,
    checkAward: awardItems.length === 0,
  };
}
