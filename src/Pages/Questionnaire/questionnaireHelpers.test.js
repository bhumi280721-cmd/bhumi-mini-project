import {
  INITIAL_QUESTIONNAIRE_STATE,
  buildSummaryFromAnswers,
  combineTechnicalSkills,
  mapQuestionnaireToThemeData,
  validateSection,
} from "./questionnaireHelpers";

describe("questionnaireHelpers", () => {
  test("validateSection catches required fields in section 0", () => {
    const errors = validateSection(0, INITIAL_QUESTIONNAIRE_STATE);
    expect(errors.fullName).toBeDefined();
    expect(errors.professionalTitle).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.city).toBeUndefined();
  });

  test("validateSection passes section 0 when valid", () => {
    const form = {
      ...INITIAL_QUESTIONNAIRE_STATE,
      fullName: "Pranali Gadale",
      professionalTitle: "Software Developer",
      email: "pranali@example.com",
      phone: "+91 9876543210",
    };
    expect(validateSection(0, form)).toEqual({});
  });

  test("combineTechnicalSkills deduplicates across categories", () => {
    const form = {
      ...INITIAL_QUESTIONNAIRE_STATE,
      technicalSkillsSummary: "Python, React, SQL",
      programmingLanguages: "python, Java",
      frameworks: "React, Django",
    };
    expect(combineTechnicalSkills(form)).toEqual(["Python", "React", "SQL", "Java", "Django"]);
  });

  test("mapQuestionnaireToThemeData maps fresher responses and skips experience when No", () => {
    const form = {
      ...INITIAL_QUESTIONNAIRE_STATE,
      fullName: "Aarav Sharma",
      professionalTitle: "Data Analyst",
      email: "aarav@example.com",
      phone: "9876543210",
      city: "Mumbai",
      state: "Maharashtra",
      country: "India",
      preferredRole: "Data Analyst",
      experienceLevel: "Fresher",
      educations: [
        {
          level: "Bachelor's Degree",
          degree: "B.Tech",
          specialization: "Data Science",
          institution: "VJTI",
          location: "Mumbai",
          startYear: "2022",
          passingYear: "2026",
          score: "8.9 CGPA",
          status: "Pursuing",
          achievements: "",
        },
      ],
      technicalSkillsSummary: "Python, SQL, Power BI",
      skipProjects: false,
      projects: [
        {
          ...INITIAL_QUESTIONNAIRE_STATE.projects[0],
          title: "Sales Dashboard",
          technologies: "Power BI, SQL",
          outcome: "Visualized 50k rows",
        },
      ],
      hasExperience: "No",
      selectedTemplate: "Theme2",
    };

    const summary = buildSummaryFromAnswers(form);
    expect(summary).toContain("Data Analyst");

    const mapped = mapQuestionnaireToThemeData(form);
    expect(mapped.currentTheme).toBe("Theme2");
    expect(mapped.checkProj).toBe(false);
    expect(mapped.checkWork).toBe(true);
    expect(mapped.themeData.personalData.name).toBe("Aarav Sharma");
    expect(mapped.themeData.educationData.educationTitles.eTitle1).toBe("B.Tech - Data Science");
    expect(mapped.themeData.projectData.projectTitles.pTitle1).toBe("Sales Dashboard");
    expect(mapped.themeData.workData.workDesc.wDescription1).toBe("");
  });
});
