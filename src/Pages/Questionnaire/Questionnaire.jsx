import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import {
  Alert,
  AlertDescription,
  AlertIcon,
  AlertTitle,
  Box,
  Button,
  Checkbox,
  CheckboxGroup,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  Progress,
  Radio,
  RadioGroup,
  Select,
  SimpleGrid,
  Switch,
  Tag,
  Text,
  Textarea,
  useColorModeValue,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { AddIcon, DeleteIcon, CheckCircleIcon, CheckIcon } from "@chakra-ui/icons";
import ResumeContext from "../../Context/ResumeContext";
import { saveResumeToServer } from "../../utils/adminApi";
import { COLOR_SWATCHES } from "../../db/ThemeTemplateData";
import {
  ACTIVITY_OPTIONS,
  DOMAIN_OPTIONS,
  INITIAL_QUESTIONNAIRE_STATE,
  SECTION_LIST,
  SOFT_SKILL_OPTIONS,
  TEMPLATE_OPTIONS,
  buildSummaryFromAnswers,
  combineTechnicalSkills,
  emptyAchievement,
  emptyCertification,
  emptyEducation,
  emptyExperience,
  emptyLanguage,
  emptyProject,
  formatProjectSummary,
  mapQuestionnaireToThemeData,
  validateSection,
} from "./questionnaireHelpers";
import "./questionnaire.css";

const STORAGE_KEY = "imuhbQuestionnaire";

function FormField({ label, required, error, hint, children }) {
  return (
    <FormControl isRequired={required} isInvalid={Boolean(error)}>
      <FormLabel fontSize="sm" fontWeight="600" mb={1}>
        {label}
      </FormLabel>
      {hint && (
        <Text fontSize="xs" color="gray.500" mb={1.5}>
          {hint}
        </Text>
      )}
      {children}
      {error && <Text className="resume-form-error">{error}</Text>}
    </FormControl>
  );
}

export default function Questionnaire() {
  const navigate = useNavigate();
  const toast = useToast();
  const {
    setThemeData,
    setCurrentTheme,
    accentColor,
    setAccentColor,
    setShowComponent,
    setCheckProj,
    setCheckWork,
    setCheckAward,
  } = useContext(ResumeContext);

  const [form, setForm] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_QUESTIONNAIRE_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore malformed storage
    }
    return INITIAL_QUESTIONNAIRE_STATE;
  });

  const [currentSection, setCurrentSection] = useState(0);
  const [errors, setErrors] = useState({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  const pageBg = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("white", "gray.800");
  const subCardBg = useColorModeValue("gray.50", "gray.700");
  const borderCol = useColorModeValue("gray.200", "gray.700");
  const mutedText = useColorModeValue("gray.600", "gray.400");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {
      // Ignore storage quota errors
    }
  }, [form]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const updateArrayItem = (arrayKey, index, field, value) => {
    setForm((prev) => {
      const updated = prev[arrayKey].map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      );
      return { ...prev, [arrayKey]: updated };
    });
    if (arrayKey === "educations") {
      const errKey = `edu_${index}_${field}`;
      if (errors[errKey]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[errKey];
          return next;
        });
      }
    }
  };

  const addArrayItem = (arrayKey, factory) => {
    setForm((prev) => ({
      ...prev,
      [arrayKey]: [...prev[arrayKey], factory()],
    }));
  };

  const removeArrayItem = (arrayKey, index) => {
    setForm((prev) => ({
      ...prev,
      [arrayKey]: prev[arrayKey].filter((_, idx) => idx !== index),
    }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateField("profileImage", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAutoSummary = () => {
    const generated = buildSummaryFromAnswers(form);
    updateField("summary", generated);
    toast({
      title: "Summary generated",
      description: "Created from your entered details. Feel free to edit it.",
      status: "success",
      duration: 2500,
      isClosable: true,
    });
  };

  const handleFormatProject = (index) => {
    const proj = form.projects[index];
    const formatted = formatProjectSummary(proj);
    if (!formatted) {
      toast({
        title: "Add project details first",
        description: "Fill in problem, technologies, or contributions to format.",
        status: "info",
        duration: 2500,
        isClosable: true,
      });
      return;
    }
    updateArrayItem("projects", index, "description", formatted);
    toast({
      title: "Project summary formatted",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  const goToSection = (targetIndex) => {
    setCurrentSection(targetIndex);
    if (hasAttemptedSubmit) {
      setErrors(validateSection(targetIndex, form));
    } else {
      setErrors({});
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearForm = () => {
    setForm(INITIAL_QUESTIONNAIRE_STATE);
    setErrors({});
    setHasAttemptedSubmit(false);
    setCurrentSection(0);
    localStorage.removeItem(STORAGE_KEY);
    toast({
      title: "Form reset",
      status: "info",
      duration: 2000,
      isClosable: true,
    });
  };

  const incompleteSections = SECTION_LIST.map((sec, idx) => ({
    idx,
    sec,
    errs: validateSection(idx, form),
  })).filter((item) => Object.keys(item.errs).length > 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);

    if (incompleteSections.length > 0) {
      const firstMissing = incompleteSections[0];
      setCurrentSection(firstMissing.idx);
      setErrors(firstMissing.errs);
      window.scrollTo({ top: 0, behavior: "smooth" });
      toast({
        title: "Required fields still needed",
        description: `Please complete required fields in: ${incompleteSections
          .map((item) => item.sec.shortTitle)
          .join(", ")}`,
        status: "error",
        duration: 4000,
        isClosable: true,
      });
      return;
    }

    const mapped = mapQuestionnaireToThemeData(form);
    localStorage.setItem("userData", JSON.stringify(mapped.themeData));
    setThemeData(mapped.themeData);
    setCurrentTheme(mapped.currentTheme);
    setCheckProj(mapped.checkProj);
    setCheckWork(mapped.checkWork);
    setCheckAward(mapped.checkAward);
    setShowComponent(true);
    saveResumeToServer({
      themeData: mapped.themeData,
      currentTheme: mapped.currentTheme,
      accentColor,
    });

    toast({
      title: "Resume generated!",
      description: "Review your live resume preview and click Print to save as PDF.",
      status: "success",
      duration: 3500,
      isClosable: true,
    });
    navigate("/");
  };

  const progressPercent = Math.round(((currentSection + 1) / SECTION_LIST.length) * 100);
  const combinedSkillTags = combineTechnicalSkills(form);
  const sectionDisplayName = SECTION_LIST[currentSection].title.replace(/^SECTION \d+\s*–\s*/, "");

  return (
    <Box bg={pageBg} className="resume-form-page">
      <Helmet>
        <title>Resume Builder Form - IMUHB</title>
        <meta
          name="description"
          content="Fill in your personal, education, skills, projects, and experience details to build your professional PDF resume on IMUHB."
        />
      </Helmet>

      <Box className="resume-form-container" as="form" onSubmit={handleSubmit} noValidate>
        {/* Clean Step Header */}
        <Box bg={cardBg} borderColor={borderCol} className="resume-form-card">
          <Flex justify="space-between" align="center" flexWrap="wrap" gap={2} mb={2}>
            <Heading as="h1" size="lg">
              Resume Details
            </Heading>
            <Text fontSize="sm" color={mutedText} fontWeight="600">
              Step {currentSection + 1} of {SECTION_LIST.length} ({progressPercent}%)
            </Text>
          </Flex>
          <Text color={mutedText} fontSize="sm" mb={4}>
            Complete your details step by step to generate your resume. Optional sections can be skipped anytime.
          </Text>
          <Progress value={progressPercent} size="xs" colorScheme="teal" borderRadius="full" mb={4} />
          <Box className="resume-form-step-pills">
            {SECTION_LIST.map((sec, idx) => {
              const hasMissing =
                hasAttemptedSubmit && incompleteSections.some((item) => item.idx === idx);
              return (
                <Button
                  key={sec.id}
                  size="xs"
                  variant={idx === currentSection ? "solid" : "outline"}
                  colorScheme={
                    hasMissing ? "red" : idx === currentSection ? "teal" : "gray"
                  }
                  onClick={() => goToSection(idx)}
                >
                  {idx + 1}. {sec.shortTitle}
                  {hasMissing ? " *" : ""}
                </Button>
              );
            })}
          </Box>
          {hasAttemptedSubmit && incompleteSections.length > 0 && (
            <Alert status="error" borderRadius="md" mt={4} alignItems="flex-start">
              <AlertIcon />
              <Box>
                <AlertTitle fontSize="sm">
                  Important fields are still missing before generating your resume
                </AlertTitle>
                <AlertDescription fontSize="xs">
                  Please complete required (*) fields in:{" "}
                  {incompleteSections.map((item, i) => (
                    <Button
                      key={item.sec.id}
                      size="xs"
                      variant="link"
                      colorScheme="red"
                      mr={2}
                      onClick={() => goToSection(item.idx)}
                    >
                      {item.idx + 1}. {item.sec.shortTitle}
                      {i < incompleteSections.length - 1 ? "," : ""}
                    </Button>
                  ))}
                </AlertDescription>
              </Box>
            </Alert>
          )}
        </Box>

        {/* Active Step Form Card */}
        <Box bg={cardBg} borderColor={borderCol} className="resume-form-card">
          <Heading as="h2" size="md" mb={1}>
            {sectionDisplayName}
          </Heading>
          <Text fontSize="sm" color={mutedText} mb={6}>
            {currentSection === 0 && "Enter your contact information and professional profile links."}
            {currentSection === 1 && "Specify your target role, experience level, and career summary."}
            {currentSection === 2 && "Add your degrees, diplomas, or school qualifications."}
            {currentSection === 3 && "List your technical stack and interpersonal soft skills."}
            {currentSection === 4 && "Showcase academic, personal, or hackathon projects."}
            {currentSection === 5 && "Add internships or work history (freshers can skip this step)."}
            {currentSection === 6 && "Optional certifications, awards, leadership activities, and research."}
            {currentSection === 7 && "Select languages, work preferences, accent color, and template."}
          </Text>

          {/* STEP 1: PERSONAL INFORMATION */}
          {currentSection === 0 && (
            <VStack spacing={5} align="stretch">
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                <FormField label="Full Name" required error={errors.fullName}>
                  <Input
                    placeholder="e.g., Pranali Gadale"
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                  />
                </FormField>

                <FormField
                  label="Professional Title"
                  required
                  error={errors.professionalTitle}
                >
                  <Input
                    placeholder="e.g., Software Developer, Data Analyst"
                    value={form.professionalTitle}
                    onChange={(e) => updateField("professionalTitle", e.target.value)}
                  />
                </FormField>

                <FormField label="Email Address" required error={errors.email}>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                </FormField>

                <FormField label="Mobile Number" required error={errors.phone}>
                  <Input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                  />
                </FormField>
              </SimpleGrid>

              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                <FormField label="LinkedIn Profile URL">
                  <Input
                    placeholder="https://linkedin.com/in/..."
                    value={form.linkedin}
                    onChange={(e) => updateField("linkedin", e.target.value)}
                  />
                </FormField>
                <FormField label="GitHub Profile URL">
                  <Input
                    placeholder="https://github.com/..."
                    value={form.github}
                    onChange={(e) => updateField("github", e.target.value)}
                  />
                </FormField>
                <FormField label="Portfolio Website URL">
                  <Input
                    placeholder="https://yourportfolio.com"
                    value={form.portfolio}
                    onChange={(e) => updateField("portfolio", e.target.value)}
                  />
                </FormField>
                <FormField label="Other Links (Behance, Kaggle, LeetCode)">
                  <Input
                    placeholder="Additional profile URLs"
                    value={form.otherLinks}
                    onChange={(e) => updateField("otherLinks", e.target.value)}
                  />
                </FormField>
              </SimpleGrid>

              <FormField label="Profile Photograph (Optional)" hint="Used in photo-enabled templates">
                <HStack spacing={4} align="center" flexWrap="wrap">
                  <img src={form.profileImage} alt="Profile preview" className="resume-form-avatar" />
                  <Input type="file" accept="image/*" onChange={handlePhotoUpload} maxW="320px" p={1} />
                </HStack>
              </FormField>

              <Box p={4} bg={subCardBg} borderRadius="md">
                <HStack justify="space-between" mb={form.showOptionalPersonal ? 4 : 0}>
                  <Text fontSize="sm" fontWeight="500">
                    Include optional personal details (Address, DOB, Gender, Nationality)
                  </Text>
                  <Switch
                    colorScheme="teal"
                    isChecked={form.showOptionalPersonal}
                    onChange={(e) => updateField("showOptionalPersonal", e.target.checked)}
                  />
                </HStack>
                {form.showOptionalPersonal && (
                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                    <Input
                      placeholder="Current Street Address"
                      value={form.address}
                      onChange={(e) => updateField("address", e.target.value)}
                    />
                    <Input
                      placeholder="Nationality"
                      value={form.nationality}
                      onChange={(e) => updateField("nationality", e.target.value)}
                    />
                    <Input
                      type="date"
                      value={form.dob}
                      onChange={(e) => updateField("dob", e.target.value)}
                    />
                    <Select
                      placeholder="Gender (Optional)"
                      value={form.gender}
                      onChange={(e) => updateField("gender", e.target.value)}
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Non-binary">Non-binary</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </Select>
                  </SimpleGrid>
                )}
              </Box>
            </VStack>
          )}

          {/* STEP 2: CAREER PROFILE & SUMMARY */}
          {currentSection === 1 && (
            <VStack spacing={5} align="stretch">
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                <FormField label="Job Type">
                  <Select value={form.jobType} onChange={(e) => updateField("jobType", e.target.value)}>
                    {["Full-time", "Internship", "Campus Placement", "Part-time", "Freelance / Contract"].map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </Select>
                </FormField>

                <FormField label="Preferred Job Role" required error={errors.preferredRole}>
                  <Input
                    placeholder="e.g., Frontend Developer, Data Analyst"
                    value={form.preferredRole || form.professionalTitle}
                    onChange={(e) => updateField("preferredRole", e.target.value)}
                  />
                </FormField>
              </SimpleGrid>

              <FormField label="Experience Level" required error={errors.experienceLevel}>
                <RadioGroup value={form.experienceLevel} onChange={(val) => updateField("experienceLevel", val)}>
                  <SimpleGrid columns={{ base: 2, md: 3 }} spacing={3}>
                    {["Fresher", "Student", "Internship experience", "1–3 years", "3–5 years", "5+ years"].map((lvl) => (
                      <Radio key={lvl} value={lvl} colorScheme="teal">
                        {lvl}
                      </Radio>
                    ))}
                  </SimpleGrid>
                </RadioGroup>
              </FormField>

              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                <FormField label="Strongest Professional Skills">
                  <Input
                    placeholder="e.g., Problem solving, React, SQL"
                    value={form.strongestSkills}
                    onChange={(e) => updateField("strongestSkills", e.target.value)}
                  />
                </FormField>
                <FormField label="Major Career Interests">
                  <Input
                    placeholder="e.g., Cloud architecture, AI products"
                    value={form.careerInterests}
                    onChange={(e) => updateField("careerInterests", e.target.value)}
                  />
                </FormField>
                <FormField label="Short-Term Career Goals">
                  <Input
                    placeholder="Short-term goals"
                    value={form.shortTermGoals}
                    onChange={(e) => updateField("shortTermGoals", e.target.value)}
                  />
                </FormField>
                <FormField label="Long-Term Career Goals">
                  <Input
                    placeholder="Long-term goals"
                    value={form.longTermGoals}
                    onChange={(e) => updateField("longTermGoals", e.target.value)}
                  />
                </FormField>
              </SimpleGrid>

              <FormField label="What makes you suitable for this position?">
                <Textarea
                  placeholder="Highlight your key strengths or relevant background..."
                  value={form.suitability}
                  onChange={(e) => updateField("suitability", e.target.value)}
                  rows={2}
                />
              </FormField>

              <FormField
                label="Career Objective / Professional Summary"
                hint="Write your summary or click Auto-Generate to build one from your details above."
              >
                <Textarea
                  placeholder="Write a concise 2–3 sentence career objective or summary..."
                  value={form.summary}
                  onChange={(e) => updateField("summary", e.target.value)}
                  rows={4}
                  mb={3}
                />
                <Button size="sm" colorScheme="teal" variant="outline" onClick={handleAutoSummary}>
                  Draft Summary from Entered Details
                </Button>
              </FormField>
            </VStack>
          )}

          {/* STEP 3: EDUCATIONAL QUALIFICATIONS */}
          {currentSection === 2 && (
            <VStack spacing={4} align="stretch">
              {form.educations.map((edu, idx) => (
                <Box key={idx} p={4} bg={subCardBg} borderRadius="lg" border="1px solid" borderColor={borderCol}>
                  <HStack justify="space-between" mb={4}>
                    <Heading size="sm" color="teal.500">
                      Qualification #{idx + 1}
                    </Heading>
                    {form.educations.length > 1 && (
                      <Button
                        size="xs"
                        colorScheme="red"
                        variant="ghost"
                        leftIcon={<DeleteIcon />}
                        onClick={() => removeArrayItem("educations", idx)}
                      >
                        Remove
                      </Button>
                    )}
                  </HStack>

                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                    <FormField label="Qualification Level" required error={errors[`edu_${idx}_level`]}>
                      <Select
                        value={edu.level}
                        onChange={(e) => updateArrayItem("educations", idx, "level", e.target.value)}
                      >
                        <option value="10th Standard">10th Standard</option>
                        <option value="12th / Diploma">12th / Diploma</option>
                        <option value="Bachelor's Degree">Bachelor's Degree</option>
                        <option value="Master's Degree">Master's Degree</option>
                        <option value="PhD / Other">PhD / Other</option>
                      </Select>
                    </FormField>

                    <FormField label="Degree / Course Name" required={idx === 0} error={errors[`edu_${idx}_degree`]}>
                      <Input
                        placeholder="e.g., B.Tech, B.Sc, Diploma"
                        value={edu.degree}
                        onChange={(e) => updateArrayItem("educations", idx, "degree", e.target.value)}
                      />
                    </FormField>

                    <FormField label="Specialization / Branch">
                      <Input
                        placeholder="e.g., Computer Science, AI & DS"
                        value={edu.specialization}
                        onChange={(e) => updateArrayItem("educations", idx, "specialization", e.target.value)}
                      />
                    </FormField>

                    <FormField label="College / University Name" required error={errors[`edu_${idx}_institution`]}>
                      <Input
                        placeholder="Institution name"
                        value={edu.institution}
                        onChange={(e) => updateArrayItem("educations", idx, "institution", e.target.value)}
                      />
                    </FormField>

                    <FormField label="Institution Location">
                      <Input
                        placeholder="City / State"
                        value={edu.location}
                        onChange={(e) => updateArrayItem("educations", idx, "location", e.target.value)}
                      />
                    </FormField>

                    <SimpleGrid columns={2} spacing={3}>
                      <FormField label="Start Year">
                        <Input
                          placeholder="e.g., 2022"
                          value={edu.startYear}
                          onChange={(e) => updateArrayItem("educations", idx, "startYear", e.target.value)}
                        />
                      </FormField>
                      <FormField label="Passing Year" required error={errors[`edu_${idx}_passingYear`]}>
                        <Input
                          placeholder="e.g., 2026"
                          value={edu.passingYear}
                          onChange={(e) => updateArrayItem("educations", idx, "passingYear", e.target.value)}
                        />
                      </FormField>
                    </SimpleGrid>

                    <FormField label="CGPA / Percentage" required error={errors[`edu_${idx}_score`]}>
                      <Input
                        placeholder="e.g., 8.7 CGPA or 86%"
                        value={edu.score}
                        onChange={(e) => updateArrayItem("educations", idx, "score", e.target.value)}
                      />
                    </FormField>

                    <FormField label="Academic Status">
                      <Select
                        value={edu.status}
                        onChange={(e) => updateArrayItem("educations", idx, "status", e.target.value)}
                      >
                        <option value="Pursuing">Pursuing</option>
                        <option value="Completed">Completed</option>
                      </Select>
                    </FormField>
                  </SimpleGrid>

                  <Box mt={4}>
                    <FormField label="Academic Achievements (Optional)">
                      <Input
                        placeholder="e.g., Dean's List, University Ranker, Relevant Coursework"
                        value={edu.achievements}
                        onChange={(e) => updateArrayItem("educations", idx, "achievements", e.target.value)}
                      />
                    </FormField>
                  </Box>
                </Box>
              ))}

              <Button
                leftIcon={<AddIcon />}
                colorScheme="teal"
                variant="outline"
                onClick={() => addArrayItem("educations", emptyEducation)}
              >
                Add Another Qualification
              </Button>
            </VStack>
          )}

          {/* STEP 4: TECHNICAL & SOFT SKILLS */}
          {currentSection === 3 && (
            <VStack spacing={5} align="stretch">
              <FormField
                label="Core Technical Skills (Comma-separated)"
                required
                error={errors.technicalSkillsSummary}
              >
                <Textarea
                  placeholder="e.g., Python, Java, React, SQL, Git, AWS"
                  value={form.technicalSkillsSummary}
                  onChange={(e) => updateField("technicalSkillsSummary", e.target.value)}
                  rows={2}
                />
              </FormField>

              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                <FormField label="Programming Languages">
                  <Input
                    placeholder="Python, Java, C++, JavaScript"
                    value={form.programmingLanguages}
                    onChange={(e) => updateField("programmingLanguages", e.target.value)}
                  />
                </FormField>
                <FormField label="Frameworks & Libraries">
                  <Input
                    placeholder="React, Flask, Django, Node.js"
                    value={form.frameworks}
                    onChange={(e) => updateField("frameworks", e.target.value)}
                  />
                </FormField>
                <FormField label="Databases">
                  <Input
                    placeholder="MySQL, MongoDB, PostgreSQL"
                    value={form.databases}
                    onChange={(e) => updateField("databases", e.target.value)}
                  />
                </FormField>
                <FormField label="Development Tools">
                  <Input
                    placeholder="Git, VS Code, Docker"
                    value={form.tools}
                    onChange={(e) => updateField("tools", e.target.value)}
                  />
                </FormField>
                <FormField label="Cloud Platforms">
                  <Input
                    placeholder="AWS, GCP, Azure"
                    value={form.cloudPlatforms}
                    onChange={(e) => updateField("cloudPlatforms", e.target.value)}
                  />
                </FormField>
                <FormField label="Data & Visualization Tools">
                  <Input
                    placeholder="Power BI, Tableau, Excel"
                    value={form.analyticsTools}
                    onChange={(e) => updateField("analyticsTools", e.target.value)}
                  />
                </FormField>
                <FormField label="Operating Systems">
                  <Input
                    placeholder="Windows, Linux, macOS"
                    value={form.operatingSystems}
                    onChange={(e) => updateField("operatingSystems", e.target.value)}
                  />
                </FormField>
              </SimpleGrid>

              <Box>
                <FormLabel fontSize="sm" fontWeight="600" mb={2}>
                  Technical Domains of Interest
                </FormLabel>
                <CheckboxGroup
                  colorScheme="teal"
                  value={form.domains}
                  onChange={(vals) => updateField("domains", vals)}
                >
                  <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={2}>
                    {DOMAIN_OPTIONS.map((dom) => (
                      <Checkbox key={dom} value={dom}>
                        {dom}
                      </Checkbox>
                    ))}
                  </SimpleGrid>
                </CheckboxGroup>
              </Box>

              {combinedSkillTags.length > 0 && (
                <Box p={3} bg={subCardBg} borderRadius="md">
                  <Text fontSize="xs" fontWeight="600" mb={2} color={mutedText}>
                    Skills Preview ({combinedSkillTags.length}):
                  </Text>
                  <Flex wrap="wrap" gap={1.5}>
                    {combinedSkillTags.map((sk) => (
                      <Tag key={sk} size="sm" colorScheme="teal">
                        {sk}
                      </Tag>
                    ))}
                  </Flex>
                </Box>
              )}

              <Box>
                <FormLabel fontSize="sm" fontWeight="600" mb={2}>
                  Soft Skills
                </FormLabel>
                <CheckboxGroup
                  colorScheme="teal"
                  value={form.softSkills}
                  onChange={(vals) => updateField("softSkills", vals)}
                >
                  <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={2} mb={3}>
                    {SOFT_SKILL_OPTIONS.map((skill) => (
                      <Checkbox key={skill} value={skill}>
                        {skill}
                      </Checkbox>
                    ))}
                  </SimpleGrid>
                </CheckboxGroup>
                <Input
                  placeholder="Other interpersonal skills (comma-separated)"
                  value={form.otherSoftSkills}
                  onChange={(e) => updateField("otherSoftSkills", e.target.value)}
                />
              </Box>
            </VStack>
          )}

          {/* STEP 5: PROJECTS */}
          {currentSection === 4 && (
            <VStack spacing={4} align="stretch">
              <HStack justify="space-between" p={3} bg={subCardBg} borderRadius="md">
                <Text fontSize="sm" fontWeight="500">
                  Skip Projects section on resume
                </Text>
                <Switch
                  colorScheme="teal"
                  isChecked={form.skipProjects}
                  onChange={(e) => updateField("skipProjects", e.target.checked)}
                />
              </HStack>

              {!form.skipProjects && (
                <>
                  {form.projects.map((proj, idx) => (
                    <Box key={idx} p={4} bg={subCardBg} borderRadius="lg" border="1px solid" borderColor={borderCol}>
                      <HStack justify="space-between" mb={4}>
                        <Heading size="sm" color="teal.500">
                          Project #{idx + 1}
                        </Heading>
                        {form.projects.length > 1 && (
                          <Button
                            size="xs"
                            colorScheme="red"
                            variant="ghost"
                            leftIcon={<DeleteIcon />}
                            onClick={() => removeArrayItem("projects", idx)}
                          >
                            Remove
                          </Button>
                        )}
                      </HStack>

                      <VStack spacing={3} align="stretch">
                        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                          <FormField label="Project Title">
                            <Input
                              placeholder="Project Title"
                              value={proj.title}
                              onChange={(e) => updateArrayItem("projects", idx, "title", e.target.value)}
                            />
                          </FormField>
                          <FormField label="Technologies Used">
                            <Input
                              placeholder="React, Node.js, MongoDB..."
                              value={proj.technologies}
                              onChange={(e) => updateArrayItem("projects", idx, "technologies", e.target.value)}
                            />
                          </FormField>
                        </SimpleGrid>

                        <HStack spacing={6} flexWrap="wrap">
                          <RadioGroup
                            value={proj.projectType}
                            onChange={(val) => updateArrayItem("projects", idx, "projectType", val)}
                          >
                            <HStack spacing={4}>
                              <Radio value="Individual" colorScheme="teal">Individual</Radio>
                              <Radio value="Team" colorScheme="teal">Team</Radio>
                            </HStack>
                          </RadioGroup>
                          {proj.projectType === "Team" && (
                            <Input
                              maxW="160px"
                              size="sm"
                              placeholder="Team size (e.g., 4)"
                              value={proj.teamSize}
                              onChange={(e) => updateArrayItem("projects", idx, "teamSize", e.target.value)}
                            />
                          )}
                        </HStack>

                        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                          <FormField label="Your Role">
                            <Input
                              placeholder="e.g., Full-Stack Developer"
                              value={proj.role}
                              onChange={(e) => updateArrayItem("projects", idx, "role", e.target.value)}
                            />
                          </FormField>
                          <FormField label="Problem Solved">
                            <Input
                              placeholder="What problem does it solve?"
                              value={proj.problemSolved}
                              onChange={(e) => updateArrayItem("projects", idx, "problemSolved", e.target.value)}
                            />
                          </FormField>
                        </SimpleGrid>

                        <FormField label="Description & Key Contributions">
                          <Textarea
                            placeholder="Describe what you built and your key contributions..."
                            value={proj.description}
                            onChange={(e) => updateArrayItem("projects", idx, "description", e.target.value)}
                            rows={3}
                          />
                        </FormField>

                        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                          <FormField label="Key Contributions">
                            <Input
                              placeholder="Specific features you implemented"
                              value={proj.contributions}
                              onChange={(e) => updateArrayItem("projects", idx, "contributions", e.target.value)}
                            />
                          </FormField>
                          <FormField label="Final Outcome / Impact">
                            <Input
                              placeholder="Measurable outcome"
                              value={proj.outcome}
                              onChange={(e) => updateArrayItem("projects", idx, "outcome", e.target.value)}
                            />
                          </FormField>
                          <FormField label="GitHub Repository URL">
                            <Input
                              placeholder="https://github.com/..."
                              value={proj.githubUrl}
                              onChange={(e) => updateArrayItem("projects", idx, "githubUrl", e.target.value)}
                            />
                          </FormField>
                          <FormField label="Live Demo URL (Optional)">
                            <Input
                              placeholder="https://..."
                              value={proj.liveUrl}
                              onChange={(e) => updateArrayItem("projects", idx, "liveUrl", e.target.value)}
                            />
                          </FormField>
                        </SimpleGrid>

                        <Box>
                          <Button size="xs" colorScheme="teal" variant="outline" onClick={() => handleFormatProject(idx)}>
                            Format Details into Resume Summary
                          </Button>
                        </Box>
                      </VStack>
                    </Box>
                  ))}

                  <Button
                    leftIcon={<AddIcon />}
                    colorScheme="teal"
                    variant="outline"
                    onClick={() => addArrayItem("projects", emptyProject)}
                  >
                    Add Another Project
                  </Button>
                </>
              )}
            </VStack>
          )}

          {/* STEP 6: INTERNSHIP / WORK EXPERIENCE */}
          {currentSection === 5 && (
            <VStack spacing={4} align="stretch">
              <FormField label="Do you have internship or work experience?" hint="Freshers can select No and continue.">
                <RadioGroup value={form.hasExperience} onChange={(val) => updateField("hasExperience", val)}>
                  <HStack spacing={6}>
                    <Radio value="No" colorScheme="teal">No (Fresher / Skip this step)</Radio>
                    <Radio value="Yes" colorScheme="teal">Yes, add experience</Radio>
                  </HStack>
                </RadioGroup>
              </FormField>

              {form.hasExperience === "Yes" && (
                <>
                  {form.experiences.map((exp, idx) => (
                    <Box key={idx} p={4} bg={subCardBg} borderRadius="lg" border="1px solid" borderColor={borderCol}>
                      <HStack justify="space-between" mb={4}>
                        <Heading size="sm" color="teal.500">
                          Experience #{idx + 1}
                        </Heading>
                        {form.experiences.length > 1 && (
                          <Button
                            size="xs"
                            colorScheme="red"
                            variant="ghost"
                            leftIcon={<DeleteIcon />}
                            onClick={() => removeArrayItem("experiences", idx)}
                          >
                            Remove
                          </Button>
                        )}
                      </HStack>

                      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                        <FormField label="Company / Organization">
                          <Input
                            placeholder="Company name"
                            value={exp.company}
                            onChange={(e) => updateArrayItem("experiences", idx, "company", e.target.value)}
                          />
                        </FormField>
                        <FormField label="Designation / Role">
                          <Input
                            placeholder="Job title"
                            value={exp.designation}
                            onChange={(e) => updateArrayItem("experiences", idx, "designation", e.target.value)}
                          />
                        </FormField>
                        <FormField label="Employment Type">
                          <Select
                            value={exp.employmentType}
                            onChange={(e) => updateArrayItem("experiences", idx, "employmentType", e.target.value)}
                          >
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Internship">Internship</option>
                            <option value="Freelancing">Freelancing</option>
                            <option value="Contract">Contract</option>
                            <option value="Apprenticeship">Apprenticeship</option>
                          </Select>
                        </FormField>
                        <FormField label="Company Website (Optional)">
                          <Input
                            placeholder="https://..."
                            value={exp.companyUrl}
                            onChange={(e) => updateArrayItem("experiences", idx, "companyUrl", e.target.value)}
                          />
                        </FormField>
                        <FormField label="Joining Date">
                          <Input
                            placeholder="e.g., Jun 2025"
                            value={exp.joiningDate}
                            onChange={(e) => updateArrayItem("experiences", idx, "joiningDate", e.target.value)}
                          />
                        </FormField>
                        <FormField label="End Date">
                          <Input
                            placeholder="e.g., Aug 2025"
                            isDisabled={exp.ongoing}
                            value={exp.ongoing ? "Present" : exp.endDate}
                            onChange={(e) => updateArrayItem("experiences", idx, "endDate", e.target.value)}
                          />
                        </FormField>
                      </SimpleGrid>

                      <HStack mt={3} mb={3} spacing={6}>
                        <Checkbox
                          colorScheme="teal"
                          isChecked={exp.ongoing}
                          onChange={(e) => updateArrayItem("experiences", idx, "ongoing", e.target.checked)}
                        >
                          Currently ongoing
                        </Checkbox>
                        <Checkbox
                          colorScheme="teal"
                          isChecked={exp.hasCertificate}
                          onChange={(e) => updateArrayItem("experiences", idx, "hasCertificate", e.target.checked)}
                        >
                          Have experience certificate
                        </Checkbox>
                      </HStack>

                      <VStack spacing={3} align="stretch">
                        <FormField label="Responsibilities & Contributions">
                          <Textarea
                            placeholder="Describe your day-to-day responsibilities and major contributions..."
                            value={exp.responsibilities}
                            onChange={(e) => updateArrayItem("experiences", idx, "responsibilities", e.target.value)}
                            rows={3}
                          />
                        </FormField>
                        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                          <FormField label="Tools & Technologies Used">
                            <Input
                              placeholder="React, Python, AWS..."
                              value={exp.technologies}
                              onChange={(e) => updateArrayItem("experiences", idx, "technologies", e.target.value)}
                            />
                          </FormField>
                          <FormField label="Measurable Results">
                            <Input
                              placeholder="e.g., Reduced load time by 30%"
                              value={exp.measurableResults}
                              onChange={(e) => updateArrayItem("experiences", idx, "measurableResults", e.target.value)}
                            />
                          </FormField>
                        </SimpleGrid>
                      </VStack>
                    </Box>
                  ))}

                  <Button
                    leftIcon={<AddIcon />}
                    colorScheme="teal"
                    variant="outline"
                    onClick={() => addArrayItem("experiences", emptyExperience)}
                  >
                    Add Another Experience
                  </Button>
                </>
              )}
            </VStack>
          )}

          {/* STEP 7: CERTIFICATIONS, ACHIEVEMENTS, ACTIVITIES & RESEARCH */}
          {currentSection === 6 && (
            <VStack spacing={5} align="stretch">
              <Box>
                <FormLabel fontSize="sm" fontWeight="600" mb={2}>
                  Certifications & Courses (Optional)
                </FormLabel>
                <VStack spacing={3} align="stretch">
                  {form.certifications.map((cert, idx) => (
                    <Box key={idx} p={3} bg={subCardBg} borderRadius="md" border="1px solid" borderColor={borderCol}>
                      <HStack justify="space-between" mb={2}>
                        <Text fontSize="xs" fontWeight="600" color="teal.500">
                          Certification #{idx + 1}
                        </Text>
                        {form.certifications.length > 1 && (
                          <Button
                            size="xs"
                            variant="ghost"
                            colorScheme="red"
                            onClick={() => removeArrayItem("certifications", idx)}
                          >
                            Remove
                          </Button>
                        )}
                      </HStack>
                      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
                        <Input
                          placeholder="Certification / Course Name"
                          value={cert.name}
                          onChange={(e) => updateArrayItem("certifications", idx, "name", e.target.value)}
                        />
                        <Input
                          placeholder="Issuing Organization (NPTEL, Coursera, AWS...)"
                          value={cert.issuer}
                          onChange={(e) => updateArrayItem("certifications", idx, "issuer", e.target.value)}
                        />
                        <Input
                          placeholder="Completion Month/Year"
                          value={cert.date}
                          onChange={(e) => updateArrayItem("certifications", idx, "date", e.target.value)}
                        />
                        <Input
                          placeholder="Certificate ID or Verification URL"
                          value={cert.verificationUrl}
                          onChange={(e) => updateArrayItem("certifications", idx, "verificationUrl", e.target.value)}
                        />
                      </SimpleGrid>
                    </Box>
                  ))}
                  <Button
                    size="sm"
                    leftIcon={<AddIcon />}
                    variant="outline"
                    colorScheme="teal"
                    onClick={() => addArrayItem("certifications", emptyCertification)}
                  >
                    Add Certification
                  </Button>
                </VStack>
              </Box>

              <Box>
                <FormLabel fontSize="sm" fontWeight="600" mb={2}>
                  Achievements, Hackathons & Awards (Optional)
                </FormLabel>
                <VStack spacing={3} align="stretch">
                  {form.achievements.map((ach, idx) => (
                    <Box key={idx} p={3} bg={subCardBg} borderRadius="md" border="1px solid" borderColor={borderCol}>
                      <HStack justify="space-between" mb={2}>
                        <Text fontSize="xs" fontWeight="600" color="teal.500">
                          Achievement #{idx + 1}
                        </Text>
                        {form.achievements.length > 1 && (
                          <Button
                            size="xs"
                            variant="ghost"
                            colorScheme="red"
                            onClick={() => removeArrayItem("achievements", idx)}
                          >
                            Remove
                          </Button>
                        )}
                      </HStack>
                      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
                        <Input
                          placeholder="Achievement / Award Title"
                          value={ach.title}
                          onChange={(e) => updateArrayItem("achievements", idx, "title", e.target.value)}
                        />
                        <Input
                          placeholder="Organization"
                          value={ach.organization}
                          onChange={(e) => updateArrayItem("achievements", idx, "organization", e.target.value)}
                        />
                        <Input
                          placeholder="Year"
                          value={ach.year}
                          onChange={(e) => updateArrayItem("achievements", idx, "year", e.target.value)}
                        />
                        <Input
                          placeholder="Position / Rank (if applicable)"
                          value={ach.rank}
                          onChange={(e) => updateArrayItem("achievements", idx, "rank", e.target.value)}
                        />
                      </SimpleGrid>
                    </Box>
                  ))}
                  <Button
                    size="sm"
                    leftIcon={<AddIcon />}
                    variant="outline"
                    colorScheme="teal"
                    onClick={() => addArrayItem("achievements", emptyAchievement)}
                  >
                    Add Achievement
                  </Button>
                </VStack>
              </Box>

              <Box>
                <FormLabel fontSize="sm" fontWeight="600" mb={2}>
                  Leadership & Extracurricular Activities (Optional)
                </FormLabel>
                <CheckboxGroup
                  colorScheme="teal"
                  value={form.activities}
                  onChange={(vals) => updateField("activities", vals)}
                >
                  <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={2} mb={3}>
                    {ACTIVITY_OPTIONS.map((act) => (
                      <Checkbox key={act} value={act}>
                        {act}
                      </Checkbox>
                    ))}
                  </SimpleGrid>
                </CheckboxGroup>
                <Input
                  placeholder="Briefly describe your club roles, NCC/NSS, or volunteering"
                  value={form.extracurricularDetails}
                  onChange={(e) => updateField("extracurricularDetails", e.target.value)}
                />
              </Box>

              <Box p={4} bg={subCardBg} borderRadius="md">
                <HStack justify="space-between" mb={form.hasPublications ? 4 : 0}>
                  <Text fontSize="sm" fontWeight="500">
                    Include Research & Publications (Optional)
                  </Text>
                  <Switch
                    colorScheme="teal"
                    isChecked={form.hasPublications}
                    onChange={(e) => updateField("hasPublications", e.target.checked)}
                  />
                </HStack>
                {form.hasPublications && (
                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
                    <Input
                      placeholder="Paper Title"
                      value={form.paperTitle}
                      onChange={(e) => updateField("paperTitle", e.target.value)}
                    />
                    <Input
                      placeholder="Journal / Conference Name"
                      value={form.journal}
                      onChange={(e) => updateField("journal", e.target.value)}
                    />
                    <Input
                      placeholder="Publication Year"
                      value={form.pubYear}
                      onChange={(e) => updateField("pubYear", e.target.value)}
                    />
                    <Select
                      value={form.authorRole}
                      onChange={(e) => updateField("authorRole", e.target.value)}
                    >
                      <option value="Primary Author">Primary Author</option>
                      <option value="Co-author">Co-author</option>
                    </Select>
                    <Input
                      placeholder="DOI or Publication Link"
                      value={form.doiLink}
                      onChange={(e) => updateField("doiLink", e.target.value)}
                    />
                  </SimpleGrid>
                )}
              </Box>
            </VStack>
          )}

          {/* STEP 8: LANGUAGES, ADDITIONAL INFO & RESUME DESIGN */}
          {currentSection === 7 && (
            <VStack spacing={5} align="stretch">
              <Box>
                <FormLabel fontSize="sm" fontWeight="600" mb={2}>
                  Languages Known
                </FormLabel>
                <VStack spacing={3} align="stretch">
                  {form.languages.map((lang, idx) => (
                    <Box key={idx} p={3} bg={subCardBg} borderRadius="md" border="1px solid" borderColor={borderCol}>
                      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={3} alignItems="center">
                        <Input
                          placeholder="Language (e.g., English)"
                          value={lang.language}
                          onChange={(e) => updateArrayItem("languages", idx, "language", e.target.value)}
                        />
                        <Select
                          value={lang.proficiency}
                          onChange={(e) => updateArrayItem("languages", idx, "proficiency", e.target.value)}
                        >
                          <option value="Native">Native</option>
                          <option value="Fluent">Fluent</option>
                          <option value="Professional">Professional</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Basic">Basic</option>
                        </Select>
                        <HStack justify="space-between">
                          <CheckboxGroup
                            size="sm"
                            colorScheme="teal"
                            value={lang.abilities}
                            onChange={(vals) => updateArrayItem("languages", idx, "abilities", vals)}
                          >
                            <HStack spacing={2}>
                              <Checkbox value="Speak">Speak</Checkbox>
                              <Checkbox value="Read">Read</Checkbox>
                              <Checkbox value="Write">Write</Checkbox>
                            </HStack>
                          </CheckboxGroup>
                          {form.languages.length > 1 && (
                            <Button
                              size="xs"
                              colorScheme="red"
                              variant="ghost"
                              onClick={() => removeArrayItem("languages", idx)}
                            >
                              <DeleteIcon />
                            </Button>
                          )}
                        </HStack>
                      </SimpleGrid>
                    </Box>
                  ))}
                  <Button
                    size="sm"
                    leftIcon={<AddIcon />}
                    variant="outline"
                    colorScheme="teal"
                    onClick={() => addArrayItem("languages", emptyLanguage)}
                  >
                    Add Language
                  </Button>
                </VStack>
              </Box>

              <Box>
                <FormLabel fontSize="sm" fontWeight="600" mb={2}>
                  Additional Preferences (Optional)
                </FormLabel>
                <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={2} mb={3}>
                  <Checkbox
                    colorScheme="teal"
                    isChecked={form.willingToRelocate}
                    onChange={(e) => updateField("willingToRelocate", e.target.checked)}
                  >
                    Willing to relocate
                  </Checkbox>
                  <Checkbox
                    colorScheme="teal"
                    isChecked={form.openToRemote}
                    onChange={(e) => updateField("openToRemote", e.target.checked)}
                  >
                    Open to remote work
                  </Checkbox>
                  <Checkbox
                    colorScheme="teal"
                    isChecked={form.immediateJoining}
                    onChange={(e) => updateField("immediateJoining", e.target.checked)}
                  >
                    Available for immediate joining
                  </Checkbox>
                  <Checkbox
                    colorScheme="teal"
                    isChecked={form.drivingLicence}
                    onChange={(e) => updateField("drivingLicence", e.target.checked)}
                  >
                    Valid driving licence
                  </Checkbox>
                </SimpleGrid>
                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={3}>
                  <Input
                    placeholder="Preferred work location"
                    value={form.preferredLocation}
                    onChange={(e) => updateField("preferredLocation", e.target.value)}
                  />
                  <Input
                    placeholder="Notice period (if employed)"
                    value={form.noticePeriod}
                    onChange={(e) => updateField("noticePeriod", e.target.value)}
                  />
                  <Input
                    placeholder="Professional memberships"
                    value={form.memberships}
                    onChange={(e) => updateField("memberships", e.target.value)}
                  />
                </SimpleGrid>
              </Box>

              <FormField label="Select Accent Color & Resume Template" required error={errors.selectedTemplate}>
                <Flex wrap="wrap" gap={2.5} align="center" mb={4}>
                  {COLOR_SWATCHES.map((swatch) => {
                    const isActive = accentColor === swatch.value;
                    return (
                      <Box
                        key={swatch.value}
                        title={swatch.name}
                        onClick={() => setAccentColor(swatch.value)}
                        w="26px"
                        h="26px"
                        borderRadius="full"
                        bg={swatch.value}
                        cursor="pointer"
                        display="inline-flex"
                        alignItems="center"
                        justifyContent="center"
                        boxShadow={isActive ? "0 0 0 2px #fff, 0 0 0 4px #319795" : "none"}
                      >
                        {isActive && <CheckIcon color="white" boxSize={3} />}
                      </Box>
                    );
                  })}
                  <Button
                    size="xs"
                    variant="link"
                    colorScheme="teal"
                    ml={2}
                    onClick={() => navigate("/templates")}
                  >
                    Open Template Gallery →
                  </Button>
                </Flex>

                <RadioGroup
                  value={form.selectedTemplate}
                  onChange={(val) => updateField("selectedTemplate", val)}
                >
                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
                    {TEMPLATE_OPTIONS.map((tpl) => {
                      const isSelected = form.selectedTemplate === tpl.id;
                      return (
                        <Box
                          key={tpl.id}
                          className={`resume-template-option ${
                            isSelected ? "resume-template-option-selected" : ""
                          }`}
                          onClick={() => updateField("selectedTemplate", tpl.id)}
                        >
                          <HStack justify="space-between" mb={1}>
                            <Radio value={tpl.id} colorScheme="teal" fontWeight="600">
                              <Text fontWeight="600">{tpl.name}</Text>
                            </Radio>
                            <Tag size="sm" colorScheme={isSelected ? "teal" : "gray"}>
                              {tpl.tag}
                            </Tag>
                          </HStack>
                          <Text fontSize="xs" color={mutedText} pl={6}>
                            {tpl.subtitle}
                          </Text>
                        </Box>
                      );
                    })}
                  </SimpleGrid>
                </RadioGroup>
              </FormField>
            </VStack>
          )}
        </Box>

        {/* Bottom Navigation Bar */}
        <Flex justify="space-between" align="center" mt={2} flexWrap="wrap" gap={3}>
          <HStack spacing={3}>
            {currentSection > 0 && (
              <Button variant="outline" bg={cardBg} onClick={() => goToSection(currentSection - 1)}>
                Back
              </Button>
            )}
            {currentSection < SECTION_LIST.length - 1 ? (
              <Button colorScheme="teal" onClick={() => goToSection(currentSection + 1)}>
                Next Step
              </Button>
            ) : (
              <Button type="submit" colorScheme="teal" leftIcon={<CheckCircleIcon />}>
                Generate Resume
              </Button>
            )}
          </HStack>

          <Button size="sm" variant="ghost" colorScheme="gray" onClick={handleClearForm}>
            Reset Form
          </Button>
        </Flex>
      </Box>
    </Box>
  );
}
