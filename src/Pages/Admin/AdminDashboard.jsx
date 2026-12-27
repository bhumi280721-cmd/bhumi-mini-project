import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet";
import { useReactToPrint } from "react-to-print";
import {
  Alert,
  AlertDescription,
  AlertIcon,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  SimpleGrid,
  Spinner,
  Switch,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Tag,
  Text,
  Textarea,
  useColorModeValue,
  useDisclosure,
  useToast,
  VStack,
} from "@chakra-ui/react";
import {
  CheckCircleIcon,
  DeleteIcon,
  EmailIcon,
  ExternalLinkIcon,
  LockIcon,
  RepeatIcon,
  SearchIcon,
  ViewIcon,
} from "@chakra-ui/icons";
import ResumeContext from "../../Context/ResumeContext";
import { adminApi, saveResumeToServer, setAdminToken } from "../../utils/adminApi";
import { renderThemeComponent } from "../ChooseTemplate/ChooseTemplate";

export default function AdminDashboard() {
  const toast = useToast();
  const { allTemplates, themeData, currentTheme, accentColor } = useContext(ResumeContext);

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isConfigured, setIsConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [authError, setAuthError] = useState("");

  // Auth form fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard data
  const [activeTab, setActiveTab] = useState(0);
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [dispatches, setDispatches] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState("");
  const [matchedJobs, setMatchedJobs] = useState(null);
  const [autopilotPlan, setAutopilotPlan] = useState(null);

  // Settings
  const [webhookUrl, setWebhookUrl] = useState("");
  const [ollamaModel, setOllamaModel] = useState("");
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [rapidApiKey, setRapidApiKey] = useState("");
  const [hasGeminiKey, setHasGeminiKey] = useState(false);
  const [hasRapidApiKey, setHasRapidApiKey] = useState(false);

  // Loading & filters
  const [loadingData, setLoadingData] = useState(false);
  const [matchingLoading, setMatchingLoading] = useState(false);
  const [autopilotLoading, setAutopilotLoading] = useState(false);
  const [optimizingId, setOptimizingId] = useState("");
  const [jobSearch, setJobSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [remoteOnly, setRemoteOnly] = useState(false);

  // Modals
  const previewModal = useDisclosure();
  const dispatchModal = useDisclosure();
  const [previewResume, setPreviewResume] = useState(null);
  const [dispatchJob, setDispatchJob] = useState(null);
  const [tailoredForDispatch, setTailoredForDispatch] = useState(null);
  const [tailoringDispatch, setTailoringDispatch] = useState(false);
  const [recruiterEmail, setRecruiterEmail] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [dispatching, setDispatching] = useState(false);

  const printRef = useRef();
  const handlePrintPreview = useReactToPrint({
    content: () => printRef.current,
  });

  const pageBg = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("white", "gray.800");
  const subBg = useColorModeValue("gray.50", "gray.700");
  const borderCol = useColorModeValue("gray.200", "gray.700");
  const mutedText = useColorModeValue("gray.600", "gray.400");

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [resData, jobData, dispData, settingsData] = await Promise.all([
        adminApi.getResumes(),
        adminApi.getJobs(false),
        adminApi.getDispatches(),
        adminApi.getSettings(),
      ]);
      const loadedResumes = resData.resumes || [];
      setResumes(loadedResumes);
      setJobs(jobData.jobs || []);
      setDispatches(dispData.dispatches || []);
      setWebhookUrl(settingsData.webhookUrl || "");
      setOllamaModel(settingsData.ollamaModel || "");
      setHasGeminiKey(Boolean(settingsData.hasGeminiKey));
      setHasRapidApiKey(Boolean(settingsData.hasRapidApiKey));
      if (loadedResumes.length > 0 && !selectedResumeId) {
        setSelectedResumeId(loadedResumes[0].id);
      }
    } catch (err) {
      toast({
        title: "Failed to load admin data",
        description: err.message,
        status: "error",
        duration: 3500,
        isClosable: true,
      });
    } finally {
      setLoadingData(false);
    }
  }, [selectedResumeId, toast]);

  const checkStatus = useCallback(async () => {
    setCheckingAuth(true);
    setAuthError("");
    try {
      const status = await adminApi.getStatus();
      setIsConfigured(status.isConfigured);
      setAuthenticated(status.authenticated);
      setAdminEmail(status.adminEmail || "admin@local");
      if (status.authenticated) {
        loadDashboardData();
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setCheckingAuth(false);
    }
  }, [loadDashboardData]);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");
    if (!isConfigured && loginPassword !== confirmPassword) {
      setAuthError("Passwords do not match.");
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = isConfigured
        ? await adminApi.login(loginEmail, loginPassword)
        : await adminApi.setupAdmin(loginEmail, loginPassword);
      setAdminToken(res.token);
      setAuthenticated(true);
      setIsConfigured(true);
      setAdminEmail(res.email);
      setLoginPassword("");
      setConfirmPassword("");
      toast({
        title: isConfigured ? "Signed in as Admin" : "Admin account created",
        status: "success",
        duration: 2500,
        isClosable: true,
      });
      loadDashboardData();
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = () => {
    setAdminToken("");
    setAuthenticated(false);
    setAdminEmail("");
    setResumes([]);
    setMatchedJobs(null);
  };

  const handleImportCurrentResume = async () => {
    if (!themeData?.personalData?.name || themeData.personalData.name === "Your Name") {
      toast({
        title: "No active resume in browser",
        description: "Create a resume in the Questionnaire or Builder first.",
        status: "info",
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    const res = await saveResumeToServer({ themeData, currentTheme, accentColor });
    if (res?.ok) {
      toast({
        title: "Synced current resume to library",
        status: "success",
        duration: 2500,
        isClosable: true,
      });
      loadDashboardData();
    }
  };

  const handleDeleteResume = async (id) => {
    try {
      await adminApi.deleteResume(id);
      setResumes((prev) => prev.filter((r) => r.id !== id));
      if (selectedResumeId === id) {
        setSelectedResumeId("");
        setMatchedJobs(null);
      }
      toast({ title: "Resume removed", status: "info", duration: 2000, isClosable: true });
    } catch (err) {
      toast({ title: "Delete failed", description: err.message, status: "error", duration: 3000 });
    }
  };

  const handleAtsOptimizeResume = async (resumeId) => {
    setOptimizingId(resumeId);
    try {
      const res = await adminApi.atsOptimize(resumeId, null, true);
      toast({
        title: `ATS Optimized (${res.provider})`,
        description: `ATS Score: ${res.atsBefore.atsScore} → ${res.atsAfter.atsScore}/100`,
        status: "success",
        duration: 3500,
        isClosable: true,
      });
      loadDashboardData();
    } catch (err) {
      toast({ title: "ATS optimization failed", description: err.message, status: "error", duration: 3000 });
    } finally {
      setOptimizingId("");
    }
  };

  const handleRunAutopilot = async () => {
    setAutopilotLoading(true);
    try {
      const res = await adminApi.runAutopilot(true);
      setAutopilotPlan(res);
      toast({
        title: "AI Auto-Pilot Complete!",
        description: `Converted ${res.processedCount} resume(s) to ATS-friendly format & matched across ${res.totalJobsScanned} live jobs.`,
        status: "success",
        duration: 4500,
        isClosable: true,
      });
      loadDashboardData();
    } catch (err) {
      toast({ title: "Auto-Pilot error", description: err.message, status: "error", duration: 3500 });
    } finally {
      setAutopilotLoading(false);
    }
  };

  const handleMatchForResume = async (resumeId) => {
    if (!resumeId) return;
    setSelectedResumeId(resumeId);
    setMatchingLoading(true);
    setActiveTab(1);
    try {
      const data = await adminApi.matchJobs(resumeId);
      setMatchedJobs(data.matches || []);
    } catch (err) {
      toast({ title: "Matching failed", description: err.message, status: "error", duration: 3000 });
    } finally {
      setMatchingLoading(false);
    }
  };

  const handleRefreshJobs = async () => {
    setLoadingData(true);
    try {
      const data = await adminApi.getJobs(true);
      setJobs(data.jobs || []);
      if (selectedResumeId) {
        const matchData = await adminApi.matchJobs(selectedResumeId);
        setMatchedJobs(matchData.matches || []);
      }
      toast({
        title: "Refreshed live company opportunities",
        description: `Loaded ${data.jobs?.length || 0} jobs across Arbeitnow, Remotive, Jobicy & Himalayas.`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (err) {
      toast({ title: "Refresh failed", description: err.message, status: "error", duration: 3000 });
    } finally {
      setLoadingData(false);
    }
  };

  const selectedResume = useMemo(
    () => resumes.find((r) => r.id === selectedResumeId) || null,
    [resumes, selectedResumeId]
  );

  const availableSources = useMemo(() => {
    const set = new Set(["All"]);
    (matchedJobs || jobs).forEach((j) => {
      if (j.source) set.add(j.source);
    });
    return Array.from(set);
  }, [matchedJobs, jobs]);

  const displayedJobs = useMemo(() => {
    const base = matchedJobs || jobs;
    const q = jobSearch.trim().toLowerCase();
    return base.filter((job) => {
      if (sourceFilter !== "All" && job.source !== sourceFilter) return false;
      if (remoteOnly && !job.remote) return false;
      if (!q) return true;
      const hay = `${job.title} ${job.company} ${job.location} ${job.source} ${(job.extractedSkills || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [matchedJobs, jobs, jobSearch, sourceFilter, remoteOnly]);

  const openDispatchModal = async (job, candidateOverride = null) => {
    const cand = candidateOverride || selectedResume;
    if (candidateOverride) {
      setSelectedResumeId(candidateOverride.id);
    }
    setDispatchJob(job);
    setRecruiterEmail("");
    setTailoredForDispatch(null);
    const matchedList = (job.matchedSkills || []).join(", ");
    setCoverNote(
      cand
        ? `Hello ${job.company} Hiring Team,\n\nI am sharing ${cand.personalData?.name}'s ATS-optimized resume for the ${job.title} position.\n\nKey matching skills: ${matchedList || cand.personalData?.skill}\n\nSummary:\n${cand.personalData?.summary}\n\nContact: ${cand.personalData?.email} | ${cand.personalData?.phone}`
        : ""
    );
    dispatchModal.onOpen();

    if (cand) {
      setTailoringDispatch(true);
      try {
        const res = await adminApi.atsOptimize(cand.id, job, false);
        setTailoredForDispatch(res);
        if (res.coverNote) {
          setCoverNote(res.coverNote);
        } else {
          setCoverNote(
            `Hello ${job.company} Hiring Team,\n\nI am sharing ${res.tailoredResume.personalData?.name}'s ATS-tailored resume for the ${job.title} position.\n\nMatched skills: ${res.matchedKeywords.join(", ") || res.tailoredResume.personalData?.skill}\n\nSummary:\n${res.tailoredResume.personalData?.summary}\n\nContact: ${res.tailoredResume.personalData?.email} | ${res.tailoredResume.personalData?.phone}`
          );
        }
      } catch {
        // Keep base cover note if tailoring call fails
      } finally {
        setTailoringDispatch(false);
      }
    }
  };

  const handleDispatch = async (method) => {
    if (!selectedResume || !dispatchJob) return;
    if (method === "mailto") {
      const subject = encodeURIComponent(
        `Application: ${dispatchJob.title} - ${selectedResume.personalData?.name}`
      );
      const body = encodeURIComponent(coverNote);
      window.open(
        `mailto:${encodeURIComponent(recruiterEmail.trim())}?subject=${subject}&body=${body}`,
        "_blank"
      );
    } else if (method === "portal" && dispatchJob.url) {
      window.open(dispatchJob.url, "_blank", "noopener,noreferrer");
    }

    setDispatching(true);
    try {
      const res = await adminApi.dispatchResume({
        resumeId: selectedResume.id,
        jobId: dispatchJob.id,
        company: dispatchJob.company,
        jobTitle: dispatchJob.title,
        jobUrl: dispatchJob.url,
        recipientEmail: recruiterEmail.trim(),
        method,
        coverNote,
      });
      setDispatches((prev) => [res.dispatch, ...prev]);
      toast({
        title: res.dispatch.deliveryStatus,
        description: `${selectedResume.personalData?.name} → ${dispatchJob.company}`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      dispatchModal.onClose();
    } catch (err) {
      toast({ title: "Dispatch error", description: err.message, status: "error", duration: 3500 });
    } finally {
      setDispatching(false);
    }
  };

  const handleLockAdmin = async (e) => {
    e.preventDefault();
    if (loginPassword !== confirmPassword) {
      toast({ title: "Passwords do not match", status: "error", duration: 3000 });
      return;
    }
    try {
      const res = await adminApi.lockAdmin(loginEmail, loginPassword);
      setAdminToken(res.token);
      setIsConfigured(true);
      setAdminEmail(res.email);
      setLoginPassword("");
      setConfirmPassword("");
      toast({
        title: "Admin password protection enabled",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (err) {
      toast({ title: "Setup failed", description: err.message, status: "error", duration: 3000 });
    }
  };

  const handleSaveSettings = async () => {
    try {
      const res = await adminApi.saveSettings({
        webhookUrl,
        ollamaModel,
        geminiApiKey,
        rapidApiKey,
      });
      setHasGeminiKey(Boolean(res.hasGeminiKey));
      setHasRapidApiKey(Boolean(res.hasRapidApiKey));
      setGeminiApiKey("");
      setRapidApiKey("");
      toast({ title: "AI & Portal settings saved", status: "success", duration: 2500, isClosable: true });
    } catch (err) {
      toast({ title: "Save failed", description: err.message, status: "error", duration: 3000 });
    }
  };

  const portalSearchQuery = useMemo(() => {
    if (!selectedResume) return "software developer";
    const role = (selectedResume.personalData?.profile || "").split("|")[0].trim();
    const topSkill = (selectedResume.personalData?.skill || "").split(",")[0]?.trim() || "";
    return `${role} ${topSkill}`.trim() || "software developer";
  }, [selectedResume]);

  if (checkingAuth) {
    return (
      <Flex bg={pageBg} minH="calc(100vh - 64px)" align="center" justify="center">
        <Spinner size="xl" color="teal.500" />
      </Flex>
    );
  }

  // Admin-Only Authentication Gate (only shown once password protection is enabled)
  if (!authenticated) {
    return (
      <Box bg={pageBg} minH="calc(100vh - 64px)" py={12} px={4}>
        <Helmet>
          <title>Admin Access - IMUHB</title>
        </Helmet>
        <Container maxW="440px">
          <Box bg={cardBg} p={8} borderRadius="xl" border="1px solid" borderColor={borderCol} boxShadow="md">
            <VStack spacing={4} align="stretch" as="form" onSubmit={handleAuthSubmit}>
              <Flex align="center" gap={2}>
                <LockIcon color="teal.500" boxSize={5} />
                <Heading size="md">IMUHB Admin Sign In</Heading>
              </Flex>
              <Text fontSize="sm" color={mutedText}>
                Restricted area. Sign in with your verified administrator credentials.
              </Text>

              {authError && (
                <Alert status="error" borderRadius="md" fontSize="sm">
                  <AlertIcon />
                  <AlertDescription>{authError}</AlertDescription>
                </Alert>
              )}

              <FormControl isRequired>
                <FormLabel fontSize="sm">Admin Email</FormLabel>
                <Input
                  type="email"
                  placeholder="admin@company.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="sm">Password</FormLabel>
                <Input
                  type="password"
                  placeholder="Enter admin password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
              </FormControl>

              <Button type="submit" colorScheme="teal" isLoading={authSubmitting} mt={2}>
                Sign In to Admin Portal
              </Button>
            </VStack>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box bg={pageBg} minH="calc(100vh - 64px)" py={8} px={4}>
      <Helmet>
        <title>Admin Portal - IMUHB</title>
      </Helmet>

      <Container maxW="1280px">
        {/* Admin Header */}
        <Flex justify="space-between" align="center" mb={5} flexWrap="wrap" gap={3}>
          <Box>
            <HStack spacing={2} mb={1} flexWrap="wrap">
              <LockIcon color="teal.500" />
              <Heading size="lg">IMUHB Admin Portal</Heading>
              <Badge colorScheme={isConfigured ? "teal" : "orange"}>
                {isConfigured ? `Verified: ${adminEmail}` : "Open Access (Lock anytime in Settings)"}
              </Badge>
            </HStack>
            <Text fontSize="sm" color={mutedText}>
              Manage saved resumes, check ATS readiness, match candidate skills with open roles, and send applications to companies.
            </Text>
          </Box>
          <HStack spacing={2} flexWrap="wrap">
            <Button
              size="sm"
              colorScheme="teal"
              isLoading={autopilotLoading}
              loadingText="Matching..."
              onClick={handleRunAutopilot}
            >
              Optimize & Match All
            </Button>
            <Button size="sm" variant="outline" colorScheme="blue" onClick={handleImportCurrentResume}>
              Import Browser Resume
            </Button>
            <Button size="sm" leftIcon={<RepeatIcon />} onClick={loadDashboardData} isLoading={loadingData}>
              Refresh
            </Button>
            {isConfigured && (
              <Button size="sm" colorScheme="red" variant="ghost" onClick={handleLogout}>
                Sign Out
              </Button>
            )}
          </HStack>
        </Flex>

        {/* Batch Optimization & Matching Summary Panel */}
        {autopilotPlan && (
          <Box mb={6} p={5} bg={cardBg} borderRadius="lg" border="1px solid" borderColor="teal.500">
            <Flex justify="space-between" align="center" mb={3} flexWrap="wrap" gap={2}>
              <Heading size="sm">
                Optimization & Matching Summary ({autopilotPlan.processedCount} Updated • {autopilotPlan.totalJobsScanned} Jobs Checked)
              </Heading>
              <Button size="xs" variant="ghost" onClick={() => setAutopilotPlan(null)}>
                Dismiss
              </Button>
            </Flex>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
              {autopilotPlan.plan.map((item) => (
                <Box key={item.resumeId} p={4} bg={subBg} borderRadius="lg" border="1px solid" borderColor={borderCol}>
                  <Flex justify="space-between" align="center" mb={2}>
                    <Text fontWeight="bold" fontSize="sm">{item.candidateName}</Text>
                    <HStack>
                      <Badge colorScheme="green">
                        ATS {item.atsScoreBefore} → {item.atsScoreAfter}/100
                      </Badge>
                      <Badge colorScheme="purple">{item.provider}</Badge>
                    </HStack>
                  </Flex>
                  <VStack align="stretch" spacing={2}>
                    {item.topMatches.map((job) => (
                      <Flex key={job.id} justify="space-between" align="center" fontSize="xs" p={2} bg={cardBg} borderRadius="md">
                        <Box flex="1" pr={2}>
                          <Text fontWeight="600">{job.title}</Text>
                          <Text color={mutedText}>
                            {job.company} ({job.source}) • {job.matchScore}% Match
                          </Text>
                        </Box>
                        <Button
                          size="xs"
                          colorScheme="teal"
                          onClick={() => openDispatchModal(job, item.tailoredResume)}
                        >
                          Tailor & Send
                        </Button>
                      </Flex>
                    ))}
                  </VStack>
                </Box>
              ))}
            </SimpleGrid>
          </Box>
        )}

        <Tabs index={activeTab} onChange={setActiveTab} colorScheme="teal" variant="enclosed">
          <TabList flexWrap="wrap">
            <Tab fontWeight="600">Website Resumes ({resumes.length})</Tab>
            <Tab fontWeight="600">Jobs & Skill Matcher ({displayedJobs.length})</Tab>
            <Tab fontWeight="600">Dispatch Log & Settings ({dispatches.length})</Tab>
          </TabList>

          <TabPanels bg={cardBg} border="1px solid" borderColor={borderCol} borderTop="none" borderRadius="0 0 12px 12px">
            {/* TAB 1: SAVED WEBSITE RESUMES */}
            <TabPanel p={6}>
              {resumes.length === 0 ? (
                <Box textAlign="center" py={10}>
                  <Heading size="md" mb={2}>
                    No Resumes Saved Yet
                  </Heading>
                  <Text fontSize="sm" color={mutedText} mb={4}>
                    Resumes submitted through the Questionnaire or saved in the Builder automatically appear here.
                  </Text>
                  <Button colorScheme="teal" onClick={handleImportCurrentResume}>
                    Import Current Browser Resume
                  </Button>
                </Box>
              ) : (
                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={5}>
                  {resumes.map((res) => {
                    const atsScore = res.atsAudit?.atsScore ?? 80;
                    return (
                      <Box key={res.id} p={5} bg={subBg} borderRadius="lg" border="1px solid" borderColor={borderCol}>
                        <Flex justify="space-between" align="start" mb={2} gap={2}>
                          <Box>
                            <Heading size="sm">{res.personalData?.name}</Heading>
                            <Text fontSize="xs" color="teal.500" fontWeight="600">
                              {res.personalData?.profile}
                            </Text>
                          </Box>
                          <VStack align="end" spacing={1}>
                            <Badge colorScheme={atsScore >= 85 ? "green" : "orange"}>
                              ATS {atsScore}/100
                            </Badge>
                            <Badge colorScheme="blue" fontSize="0.65rem">
                              {res.currentTheme}
                            </Badge>
                          </VStack>
                        </Flex>

                        <Text fontSize="xs" color={mutedText} mb={2}>
                          {res.personalData?.email} • {res.personalData?.phone}
                        </Text>

                        <Text fontSize="xs" noOfLines={2} mb={3}>
                          {res.personalData?.summary}
                        </Text>

                        <Flex wrap="wrap" gap={1} mb={3}>
                          {(res.personalData?.skill || "")
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean)
                            .slice(0, 6)
                            .map((sk, idx) => (
                              <Tag key={idx} size="xs" colorScheme="teal">
                                {sk}
                              </Tag>
                            ))}
                        </Flex>

                        {res.atsAudit?.issues?.length > 0 && (
                          <Text fontSize="xs" color="orange.500" mb={3}>
                            ATS Tip: {res.atsAudit.issues[0]}
                          </Text>
                        )}

                        <HStack spacing={1.5} flexWrap="wrap">
                          <Button
                            size="xs"
                            leftIcon={<ViewIcon />}
                            variant="outline"
                            onClick={() => {
                              setPreviewResume(res);
                              previewModal.onOpen();
                            }}
                          >
                            PDF
                          </Button>
                          <Button
                            size="xs"
                            colorScheme="purple"
                            variant="outline"
                            isLoading={optimizingId === res.id}
                            onClick={() => handleAtsOptimizeResume(res.id)}
                          >
                            Make ATS
                          </Button>
                          <Button
                            size="xs"
                            colorScheme="teal"
                            flex="1"
                            onClick={() => handleMatchForResume(res.id)}
                          >
                            Match Jobs
                          </Button>
                          <Button
                            size="xs"
                            colorScheme="red"
                            variant="ghost"
                            aria-label="Delete resume"
                            onClick={() => handleDeleteResume(res.id)}
                          >
                            <DeleteIcon />
                          </Button>
                        </HStack>
                      </Box>
                    );
                  })}
                </SimpleGrid>
              )}
            </TabPanel>

            {/* TAB 2: TRENDING JOBS & SKILL MATCHER */}
            <TabPanel p={6}>
              <Flex justify="space-between" align="center" flexWrap="wrap" gap={3} mb={4}>
                <HStack spacing={3} flexWrap="wrap" flex="1">
                  <Select
                    maxW="280px"
                    size="sm"
                    placeholder="Select candidate resume..."
                    value={selectedResumeId}
                    onChange={(e) => {
                      const id = e.target.value;
                      setSelectedResumeId(id);
                      if (id) {
                        handleMatchForResume(id);
                      } else {
                        setMatchedJobs(null);
                      }
                    }}
                  >
                    {resumes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.personalData?.name} ({r.personalData?.email})
                      </option>
                    ))}
                  </Select>

                  <Select
                    maxW="170px"
                    size="sm"
                    value={sourceFilter}
                    onChange={(e) => setSourceFilter(e.target.value)}
                  >
                    {availableSources.map((src) => (
                      <option key={src} value={src}>
                        {src === "All" ? "All Portals" : src}
                      </option>
                    ))}
                  </Select>

                  <Input
                    maxW="230px"
                    size="sm"
                    placeholder="Filter title, company, skill..."
                    value={jobSearch}
                    onChange={(e) => setJobSearch(e.target.value)}
                  />

                  <HStack>
                    <Switch
                      size="sm"
                      colorScheme="teal"
                      isChecked={remoteOnly}
                      onChange={(e) => setRemoteOnly(e.target.checked)}
                    />
                    <Text fontSize="xs">Remote only</Text>
                  </HStack>
                </HStack>

                <Button
                  size="sm"
                  colorScheme="blue"
                  variant="outline"
                  leftIcon={<SearchIcon />}
                  onClick={handleRefreshJobs}
                  isLoading={loadingData || matchingLoading}
                >
                  Fetch Live Jobs
                </Button>
              </Flex>

              {/* Direct Portal Search Bar for LinkedIn, Naukri & Unstop */}
              <Flex
                p={3}
                mb={5}
                bg={subBg}
                borderRadius="md"
                border="1px solid"
                borderColor={borderCol}
                justify="space-between"
                align="center"
                flexWrap="wrap"
                gap={2}
              >
                <Text fontSize="xs" color={mutedText}>
                  <strong>External Portal Search</strong> (pre-filled for{" "}
                  <Text as="span" fontWeight="600">
                    {selectedResume?.personalData?.name || "selected role"}
                  </Text>{" "}
                  — "{portalSearchQuery}"):
                </Text>
                <HStack spacing={2} flexWrap="wrap">
                  <Button
                    as="a"
                    href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(portalSearchQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="xs"
                    colorScheme="linkedin"
                    rightIcon={<ExternalLinkIcon />}
                  >
                    Search LinkedIn
                  </Button>
                  <Button
                    as="a"
                    href={`https://www.naukri.com/${encodeURIComponent(
                      portalSearchQuery.toLowerCase().replace(/\s+/g, "-")
                    )}-jobs`}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="xs"
                    colorScheme="blue"
                    variant="outline"
                    rightIcon={<ExternalLinkIcon />}
                  >
                    Search Naukri
                  </Button>
                  <Button
                    as="a"
                    href={`https://unstop.com/jobs?searchTerm=${encodeURIComponent(portalSearchQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="xs"
                    colorScheme="purple"
                    variant="outline"
                    rightIcon={<ExternalLinkIcon />}
                  >
                    Search Unstop
                  </Button>
                </HStack>
              </Flex>

              {matchingLoading ? (
                <Flex justify="center" py={10}>
                  <Spinner size="lg" color="teal.500" />
                </Flex>
              ) : (
                <VStack spacing={4} align="stretch">
                  {displayedJobs.slice(0, 35).map((job) => (
                    <Box key={job.id} p={4} bg={subBg} borderRadius="lg" border="1px solid" borderColor={borderCol}>
                      <Flex justify="space-between" align="start" flexWrap="wrap" gap={3}>
                        <Box flex="1" minW="240px">
                          <HStack spacing={2} mb={1} flexWrap="wrap">
                            <Heading size="sm">{job.title}</Heading>
                            {typeof job.matchScore === "number" && (
                              <Badge
                                colorScheme={
                                  job.matchScore >= 60 ? "green" : job.matchScore >= 35 ? "blue" : "gray"
                                }
                              >
                                {job.matchScore}% Skill Match
                              </Badge>
                            )}
                            <Badge colorScheme="purple">{job.source}</Badge>
                            {job.remote && <Badge colorScheme="teal">Remote</Badge>}
                          </HStack>

                          <Text fontSize="sm" fontWeight="600" color={mutedText} mb={1}>
                            {job.company} • {job.location} • Posted {job.postedAt}
                          </Text>

                          <Text fontSize="xs" color={mutedText} noOfLines={2} mb={2.5}>
                            {job.description}
                          </Text>

                          {job.matchedSkills && job.matchedSkills.length > 0 && (
                            <HStack spacing={1.5} mb={1.5} flexWrap="wrap">
                              <Text fontSize="xs" fontWeight="600" color="green.500">
                                Matched:
                              </Text>
                              {job.matchedSkills.map((sk) => (
                                <Tag key={sk} size="xs" colorScheme="green">
                                  {sk}
                                </Tag>
                              ))}
                            </HStack>
                          )}

                          {(job.missingSkills?.length ? job.missingSkills : job.extractedSkills || []).length > 0 && (
                            <HStack spacing={1.5} flexWrap="wrap">
                              <Text fontSize="xs" color={mutedText}>
                                {job.missingSkills ? "Company requires:" : "Skills:"}
                              </Text>
                              {(job.missingSkills || job.extractedSkills || []).slice(0, 6).map((sk) => (
                                <Tag key={sk} size="xs" colorScheme="gray">
                                  {sk}
                                </Tag>
                              ))}
                            </HStack>
                          )}
                        </Box>

                        <VStack spacing={2} align="stretch" minW="185px">
                          <Button
                            size="sm"
                            colorScheme="teal"
                            isDisabled={!selectedResume}
                            onClick={() => openDispatchModal(job)}
                          >
                            Tailor & Send
                          </Button>
                          {job.url && (
                            <Button
                              as="a"
                              href={job.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              size="xs"
                              variant="outline"
                              rightIcon={<ExternalLinkIcon />}
                            >
                              View Job Post
                            </Button>
                          )}
                        </VStack>
                      </Flex>
                    </Box>
                  ))}
                </VStack>
              )}
            </TabPanel>

            {/* TAB 3: DISPATCH LOG & AI SETTINGS */}
            <TabPanel p={6}>
              <VStack spacing={6} align="stretch">
                <Box p={4} bg={subBg} borderRadius="lg" border="1px solid" borderColor={borderCol}>
                  <Heading size="sm" mb={2}>
                    Optimizer, Job Feed & Email Relay Settings
                  </Heading>
                  <Text fontSize="xs" color={mutedText} mb={4}>
                    Built-in ATS formatting and open job feeds (Arbeitnow, Remotive, Jobicy, Himalayas) work without extra keys. Add optional credentials below for LLM rewriting, JSearch aggregation, or webhook delivery.
                  </Text>
                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} mb={3}>
                    <FormControl>
                      <FormLabel fontSize="xs">
                        Gemini API Key {hasGeminiKey && <Badge colorScheme="green" ml={1}>Configured</Badge>}
                      </FormLabel>
                      <Input
                        size="sm"
                        type="password"
                        placeholder={hasGeminiKey ? "•••••••• (leave blank to keep)" : "AIza... (optional)"}
                        value={geminiApiKey}
                        onChange={(e) => setGeminiApiKey(e.target.value)}
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel fontSize="xs">Local Ollama Model (e.g., llama3.2, qwen2.5)</FormLabel>
                      <Input
                        size="sm"
                        placeholder="Optional local Ollama model name"
                        value={ollamaModel}
                        onChange={(e) => setOllamaModel(e.target.value)}
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel fontSize="xs">
                        RapidAPI JSearch Key (for LinkedIn/Naukri feed){" "}
                        {hasRapidApiKey && <Badge colorScheme="green" ml={1}>Configured</Badge>}
                      </FormLabel>
                      <Input
                        size="sm"
                        type="password"
                        placeholder={hasRapidApiKey ? "•••••••• (leave blank to keep)" : "RapidAPI key (optional)"}
                        value={rapidApiKey}
                        onChange={(e) => setRapidApiKey(e.target.value)}
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel fontSize="xs">Email / Outreach Relay Webhook URL</FormLabel>
                      <Input
                        size="sm"
                        placeholder="https://your-email-relay-webhook.example.com/send"
                        value={webhookUrl}
                        onChange={(e) => setWebhookUrl(e.target.value)}
                      />
                    </FormControl>
                  </SimpleGrid>
                  <Button size="sm" colorScheme="teal" onClick={handleSaveSettings}>
                    Save Settings
                  </Button>
                </Box>

                {!isConfigured && (
                  <Box as="form" onSubmit={handleLockAdmin} p={4} bg={subBg} borderRadius="lg" border="1px solid" borderColor={borderCol}>
                    <Heading size="sm" mb={1}>
                      Protect Admin Portal with Password (Optional)
                    </Heading>
                    <Text fontSize="xs" color={mutedText} mb={3}>
                      Currently open without login. Set an admin email and password whenever you want to require sign-in.
                    </Text>
                    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={3}>
                      <Input
                        size="sm"
                        type="email"
                        placeholder="Admin email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                      />
                      <Input
                        size="sm"
                        type="password"
                        placeholder="Password (8+ chars)"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                      />
                      <Input
                        size="sm"
                        type="password"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </SimpleGrid>
                    <Button type="submit" size="sm" colorScheme="teal" mt={3}>
                      Enable Password Lock
                    </Button>
                  </Box>
                )}

                <Divider />

                <Box>
                  <Heading size="sm" mb={3}>
                    Sent & Applied Resume History
                  </Heading>
                  {dispatches.length === 0 ? (
                    <Text fontSize="sm" color={mutedText}>
                      No resumes have been sent to companies yet.
                    </Text>
                  ) : (
                    <VStack spacing={3} align="stretch">
                      {dispatches.map((d) => (
                        <Box key={d.id} p={3} bg={subBg} borderRadius="md" border="1px solid" borderColor={borderCol}>
                          <Flex justify="space-between" align="center" flexWrap="wrap" gap={2}>
                            <Box>
                              <HStack spacing={2}>
                                <CheckCircleIcon color="green.500" />
                                <Text fontWeight="600" fontSize="sm">
                                  {d.candidateName} → {d.company} ({d.jobTitle})
                                </Text>
                              </HStack>
                              <Text fontSize="xs" color={mutedText}>
                                {new Date(d.timestamp).toLocaleString()} • By {d.adminEmail}
                                {d.recipientEmail ? ` • To: ${d.recipientEmail}` : ""}
                              </Text>
                            </Box>
                            <Badge colorScheme="green">{d.deliveryStatus}</Badge>
                          </Flex>
                        </Box>
                      ))}
                    </VStack>
                  )}
                </Box>
              </VStack>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Container>

      {/* Candidate Resume Preview & PDF Print Modal */}
      <Modal isOpen={previewModal.isOpen} onClose={previewModal.onClose} size="4xl" scrollBehavior="inside">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            {previewResume?.personalData?.name} — Resume Preview
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody bg="gray.100" p={6}>
            <Box bg="white" boxShadow="md" maxW="790px" mx="auto">
              {previewResume &&
                renderThemeComponent(
                  previewResume.currentTheme,
                  previewResume,
                  previewResume.accentColor,
                  printRef,
                  allTemplates
                )}
            </Box>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={previewModal.onClose}>
              Close
            </Button>
            <Button colorScheme="teal" onClick={handlePrintPreview}>
              Download / Print PDF
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* AI Tailored Send Candidate Resume to Real Company Modal */}
      <Modal isOpen={dispatchModal.isOpen} onClose={dispatchModal.onClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            Tailor & Send Resume to {dispatchJob?.company}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4} align="stretch">
              <Box p={3} bg={subBg} borderRadius="md" fontSize="sm">
                <Flex justify="space-between" align="center" flexWrap="wrap" gap={2}>
                  <Box>
                    <Text fontWeight="600">
                      Candidate: {selectedResume?.personalData?.name}
                    </Text>
                    <Text fontSize="xs" color={mutedText}>
                      Target Role: {dispatchJob?.title}
                      {typeof dispatchJob?.matchScore === "number"
                        ? ` (${dispatchJob.matchScore}% Skill Match)`
                        : ""}
                    </Text>
                  </Box>
                  {tailoringDispatch ? (
                    <Spinner size="sm" color="purple.500" />
                  ) : (
                    tailoredForDispatch && (
                      <HStack>
                        <Badge colorScheme="green">
                          ATS {tailoredForDispatch.atsAfter.atsScore}/100
                        </Badge>
                        <Badge colorScheme="purple">{tailoredForDispatch.provider}</Badge>
                      </HStack>
                    )
                  )}
                </Flex>
                {tailoredForDispatch && (
                  <Button
                    size="xs"
                    mt={2}
                    variant="outline"
                    colorScheme="teal"
                    leftIcon={<ViewIcon />}
                    onClick={() => {
                      setPreviewResume(tailoredForDispatch.tailoredResume);
                      previewModal.onOpen();
                    }}
                  >
                    Preview & Download Tailored ATS PDF
                  </Button>
                )}
              </Box>

              <FormControl>
                <FormLabel fontSize="sm">Company / Recruiter Email (for Email Draft or Relay)</FormLabel>
                <Input
                  type="email"
                  placeholder="careers@company.com"
                  value={recruiterEmail}
                  onChange={(e) => setRecruiterEmail(e.target.value)}
                />
              </FormControl>

              <FormControl>
                <FormLabel fontSize="sm">Tailored Cover Pitch</FormLabel>
                <Textarea
                  rows={6}
                  fontSize="xs"
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                />
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter flexWrap="wrap" gap={2}>
            {dispatchJob?.url && (
              <Button
                colorScheme="blue"
                leftIcon={<ExternalLinkIcon />}
                isLoading={dispatching}
                onClick={() => handleDispatch("portal")}
              >
                Apply on Company Portal
              </Button>
            )}
            <Button
              colorScheme="teal"
              leftIcon={<EmailIcon />}
              isLoading={dispatching}
              onClick={() => handleDispatch("mailto")}
            >
              Send via Email App
            </Button>
            {webhookUrl && (
              <Button
                colorScheme="purple"
                isLoading={dispatching}
                onClick={() => handleDispatch("webhook")}
              >
                Send via Webhook
              </Button>
            )}
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
