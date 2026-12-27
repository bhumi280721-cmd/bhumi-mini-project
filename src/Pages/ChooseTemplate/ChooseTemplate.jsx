import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  Input,
  InputGroup,
  InputLeftElement,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Radio,
  RadioGroup,
  Select,
  SimpleGrid,
  Stack,
  Text,
  useColorModeValue,
  useDisclosure,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { CheckIcon, RepeatIcon, SearchIcon, ViewIcon } from "@chakra-ui/icons";
import ResumeContext from "../../Context/ResumeContext";
import {
  COLOR_SWATCHES,
  SOURCE_COLLECTIONS,
  getTemplateById,
} from "../../db/ThemeTemplateData";
import { getPersonaForTemplate } from "../../db/samplePersonas";
import Theme1 from "../../Theme/Theme1/Theme1";
import Theme2 from "../../Theme/Theme2/Theme2";
import Theme3 from "../../Theme/Theme3/Theme3";
import Theme4 from "../../Theme/Theme4/theme4";
import Theme5 from "../../Theme/Theme5/Theme5";
import Theme6 from "../../Theme/Theme6/Theme6";
import ConfigurableTheme from "../../Theme/ConfigurableTheme/ConfigurableTheme";
import "./chooseTemplate.css";

const ITEMS_PER_PAGE = 12;

export function renderThemeComponent(
  themeId,
  themeData,
  accentColor,
  componentRef = null,
  allTemplates = []
) {
  switch (themeId) {
    case "Theme1":
      return <Theme1 componentRef={componentRef} themeData={themeData} accentColor={accentColor} />;
    case "Theme2":
      return <Theme2 componentRef={componentRef} themeData={themeData} accentColor={accentColor} />;
    case "Theme3":
      return <Theme3 componentRef={componentRef} themeData={themeData} accentColor={accentColor} />;
    case "Theme4":
      return <Theme4 componentRef={componentRef} themeData={themeData} accentColor={accentColor} />;
    case "Theme5":
      return <Theme5 componentRef={componentRef} themeData={themeData} accentColor={accentColor} />;
    case "Theme6":
      return <Theme6 componentRef={componentRef} themeData={themeData} accentColor={accentColor} />;
    default: {
      const config = getTemplateById(themeId, allTemplates);
      return (
        <ConfigurableTheme
          componentRef={componentRef}
          themeData={themeData}
          accentColor={accentColor}
          templateConfig={config}
        />
      );
    }
  }
}

export function ScaledResumeSheet({ children }) {
  const sheetRef = useRef(null);
  const [scale, setScale] = useState(0.36);

  useEffect(() => {
    const el = sheetRef.current;
    if (!el) return;

    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(w / 780);
      }
    };

    updateScale();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }
    return undefined;
  }, []);

  return (
    <Box ref={sheetRef} className="zety-paper-sheet">
      <Box className="zety-preview-scaler" style={{ transform: `scale(${scale})` }}>
        {children}
      </Box>
    </Box>
  );
}

export default function ChooseTemplate() {
  const navigate = useNavigate();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    currentTheme,
    setCurrentTheme,
    accentColor,
    setAccentColor,
    setShowComponent,
    themeData,
    setThemeData,
    allTemplates,
    syncingTemplates,
    syncDailyTemplates,
  } = useContext(ResumeContext);

  const [searchQuery, setSearchQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState("All Sources");
  const [photoFilter, setPhotoFilter] = useState("all");
  const [columnFilter, setColumnFilter] = useState("all");
  const [styleFilter, setStyleFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [useCustomColor, setUseCustomColor] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [zoomScale, setZoomScale] = useState(0.85);

  const pageBg = useColorModeValue("#fafafa", "gray.900");
  const cardBg = useColorModeValue("#ffffff", "gray.800");
  const borderCol = useColorModeValue("gray.200", "gray.700");
  const mutedText = useColorModeValue("gray.600", "gray.400");

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allTemplates.filter((tpl) => {
      if (q) {
        const hay = `${tpl.name} ${tpl.source} ${tpl.style} ${tpl.experienceLevel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (sourceFilter !== "All Sources" && tpl.source !== sourceFilter) return false;
      if (photoFilter === "with" && !tpl.hasPhoto) return false;
      if (photoFilter === "without" && tpl.hasPhoto) return false;
      if (columnFilter === "1" && tpl.columns !== 1) return false;
      if (columnFilter === "2" && tpl.columns !== 2) return false;
      if (styleFilter !== "all" && tpl.style !== styleFilter) return false;
      if (experienceFilter !== "all" && tpl.experienceLevel !== experienceFilter) return false;
      return true;
    });
  }, [allTemplates, searchQuery, sourceFilter, photoFilter, columnFilter, styleFilter, experienceFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredTemplates.length / ITEMS_PER_PAGE));

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, sourceFilter, photoFilter, columnFilter, styleFilter, experienceFilter]);

  const paginatedTemplates = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTemplates.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredTemplates, currentPage]);

  const getPreviewDataForTemplate = (tpl) => {
    return getPersonaForTemplate(tpl.personaIndex || 0);
  };

  const getTemplateColor = (tpl) => {
    return useCustomColor ? accentColor : tpl.defaultColor || accentColor;
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSourceFilter("All Sources");
    setPhotoFilter("all");
    setColumnFilter("all");
    setStyleFilter("all");
    setExperienceFilter("all");
    setUseCustomColor(false);
  };

  const handleSwatchSelect = (color) => {
    setUseCustomColor(true);
    setAccentColor(color);
  };

  const handleSelectTemplate = (tpl) => {
    const chosenColor = getTemplateColor(tpl);
    setAccentColor(chosenColor);
    if (themeData?.personalData?.name === "Your Name") {
      const persona = getPersonaForTemplate(tpl.personaIndex || 0);
      if (persona) {
        const { personaLabel, industry, id, ...resumeFields } = persona;
        localStorage.setItem("userData", JSON.stringify(resumeFields));
        setThemeData(resumeFields);
      }
    }
    setCurrentTheme(tpl.id);
    setShowComponent(true);
    navigate("/");
  };

  const handleOpenPreview = (tpl) => {
    setPreviewTemplate(tpl);
    onOpen();
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleManualSync = async () => {
    const res = await syncDailyTemplates(true);
    toast({
      title: res?.added > 0 ? "Added new templates" : "Library is up to date",
      status: res?.added > 0 ? "success" : "info",
      duration: 2500,
      isClosable: true,
    });
  };

  const activeSwatchName = useCustomColor
    ? COLOR_SWATCHES.find((s) => s.value === accentColor)?.name || "Custom"
    : "Default";

  return (
    <Box bg={pageBg} className="zety-page">
      <Helmet>
        <title>Choose Template - IMUHB</title>
        <meta
          name="description"
          content="Choose a resume template, pick your color palette, and export your resume as a PDF."
        />
      </Helmet>

      {/* Clean Header */}
      <Box maxW="1280px" mx="auto" mb={7}>
        <Flex justify="space-between" align="flex-end" flexWrap="wrap" gap={4}>
          <Box>
            <Heading as="h1" size="lg" fontWeight="700" letterSpacing="-0.02em" mb={1}>
              Resume Templates
            </Heading>
            <Text color={mutedText} fontSize="sm">
              Select a template to start editing or preview with sample details.
            </Text>
          </Box>
          <HStack spacing={2}>
            <Button
              size="sm"
              variant="ghost"
              leftIcon={<RepeatIcon />}
              isLoading={syncingTemplates}
              loadingText="Checking"
              onClick={handleManualSync}
            >
              Check for updates
            </Button>
            <Button
              size="sm"
              bg="gray.900"
              color="white"
              _hover={{ bg: "gray.700" }}
              onClick={() => navigate("/questionnaire")}
            >
              Fill resume form
            </Button>
          </HStack>
        </Flex>
      </Box>

      {/* Sidebar + A4 Sheet Grid */}
      <Box className="zety-layout">
        {/* Left Filters Sidebar */}
        <Box bg={cardBg} borderColor={borderCol} className="zety-sidebar">
          <Flex justify="space-between" align="center" mb={{ base: showMobileFilters ? 4 : 0, lg: 4 }}>
            <HStack spacing={2}>
              <Text fontSize="sm" fontWeight="600">
                Filters
              </Text>
              <Button
                size="xs"
                variant="outline"
                display={{ base: "inline-flex", lg: "none" }}
                onClick={() => setShowMobileFilters(!showMobileFilters)}
              >
                {showMobileFilters ? "Hide" : "Show"}
              </Button>
            </HStack>
            <Button size="xs" variant="link" color={mutedText} onClick={handleClearFilters}>
              Reset
            </Button>
          </Flex>

          <Box display={{ base: showMobileFilters ? "block" : "none", lg: "block" }}>
            <Box mb={4}>
              <InputGroup size="sm">
                <InputLeftElement pointerEvents="none">
                  <SearchIcon color="gray.400" />
                </InputLeftElement>
                <Input
                  placeholder="Search by name or style"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  borderRadius="md"
                />
              </InputGroup>
            </Box>

            <Box mb={4}>
              <Text fontSize="xs" fontWeight="600" color={mutedText} mb={1.5}>
                Collection
              </Text>
              <Select
                size="sm"
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
              >
                {SOURCE_COLLECTIONS.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </Select>
            </Box>

            <Divider mb={4} />

            <Box mb={4}>
              <Flex justify="space-between" align="center" mb={2}>
                <Text fontSize="xs" fontWeight="600" color={mutedText}>
                  Color ({activeSwatchName})
                </Text>
                {useCustomColor && (
                  <Button size="xs" variant="link" onClick={() => setUseCustomColor(false)}>
                    Default
                  </Button>
                )}
              </Flex>
              <Flex wrap="wrap" gap={2}>
                {COLOR_SWATCHES.map((swatch) => {
                  const isActive = useCustomColor && accentColor === swatch.value;
                  return (
                    <Box
                      key={swatch.value}
                      title={swatch.name}
                      bg={swatch.value}
                      className={`zety-swatch ${isActive ? "zety-swatch-active" : ""}`}
                      onClick={() => handleSwatchSelect(swatch.value)}
                    >
                      {isActive && <CheckIcon color="white" boxSize={2.5} />}
                    </Box>
                  );
                })}
              </Flex>
            </Box>

            <Divider mb={4} />

            <Box mb={4}>
              <Text fontSize="xs" fontWeight="600" color={mutedText} mb={2}>
                Headshot
              </Text>
              <RadioGroup value={photoFilter} onChange={setPhotoFilter}>
                <Stack spacing={1.5}>
                  <Radio value="all" size="sm" colorScheme="gray">All</Radio>
                  <Radio value="with" size="sm" colorScheme="gray">With photo</Radio>
                  <Radio value="without" size="sm" colorScheme="gray">Without photo</Radio>
                </Stack>
              </RadioGroup>
            </Box>

            <Divider mb={4} />

            <Box mb={4}>
              <Text fontSize="xs" fontWeight="600" color={mutedText} mb={2}>
                Layout
              </Text>
              <RadioGroup value={columnFilter} onChange={setColumnFilter}>
                <Stack spacing={1.5}>
                  <Radio value="all" size="sm" colorScheme="gray">All</Radio>
                  <Radio value="1" size="sm" colorScheme="gray">1 column</Radio>
                  <Radio value="2" size="sm" colorScheme="gray">2 columns</Radio>
                </Stack>
              </RadioGroup>
            </Box>

            <Divider mb={4} />

            <Box mb={4}>
              <Text fontSize="xs" fontWeight="600" color={mutedText} mb={2}>
                Style
              </Text>
              <RadioGroup value={styleFilter} onChange={setStyleFilter}>
                <Stack spacing={1.5}>
                  <Radio value="all" size="sm" colorScheme="gray">All</Radio>
                  <Radio value="Simple / ATS" size="sm" colorScheme="gray">Simple / ATS</Radio>
                  <Radio value="Modern" size="sm" colorScheme="gray">Modern</Radio>
                  <Radio value="Minimal" size="sm" colorScheme="gray">Minimal</Radio>
                  <Radio value="Creative" size="sm" colorScheme="gray">Creative</Radio>
                </Stack>
              </RadioGroup>
            </Box>

            <Divider mb={4} />

            <Box>
              <Text fontSize="xs" fontWeight="600" color={mutedText} mb={2}>
                Experience
              </Text>
              <RadioGroup value={experienceFilter} onChange={setExperienceFilter}>
                <Stack spacing={1.5}>
                  <Radio value="all" size="sm" colorScheme="gray">All levels</Radio>
                  <Radio value="Fresher / Entry-Level" size="sm" colorScheme="gray">Entry-level</Radio>
                  <Radio value="Experienced" size="sm" colorScheme="gray">Experienced</Radio>
                  <Radio value="Creative / Design" size="sm" colorScheme="gray">Design & Creative</Radio>
                </Stack>
              </RadioGroup>
            </Box>
          </Box>
        </Box>

        {/* Right Template Cards Grid */}
        <Box minW={0}>
          {filteredTemplates.length === 0 ? (
            <Box bg={cardBg} p={10} borderRadius="md" textAlign="center" border="1px solid" borderColor={borderCol}>
              <Heading size="sm" mb={2}>
                No templates match these filters
              </Heading>
              <Text color={mutedText} fontSize="sm" mb={4}>
                Try clearing a filter or search term.
              </Text>
              <Button size="sm" onClick={handleClearFilters}>
                Reset filters
              </Button>
            </Box>
          ) : (
            <>
              <SimpleGrid columns={{ base: 1, sm: 2, xl: 3 }} spacing={7}>
                {paginatedTemplates.map((tpl) => {
                  const isSelected = currentTheme === tpl.id;
                  const tplPreviewData = getPreviewDataForTemplate(tpl);
                  const tplColor = getTemplateColor(tpl);

                  return (
                    <Box key={tpl.id} className="zety-template-card">
                      {/* Paper Mat + Scaled A4 Resume Sheet */}
                      <Box className={`zety-paper-mat ${isSelected ? "zety-paper-mat-selected" : ""}`}>
                        <ScaledResumeSheet>
                          {renderThemeComponent(tpl.id, tplPreviewData, tplColor, null, allTemplates)}
                        </ScaledResumeSheet>

                        <Box className="zety-preview-overlay">
                          <Button
                            size="sm"
                            leftIcon={<ViewIcon />}
                            bg="white"
                            color="gray.900"
                            _hover={{ bg: "gray.100" }}
                            onClick={() => handleOpenPreview(tpl)}
                          >
                            Preview
                          </Button>
                          <Button
                            size="sm"
                            bg="gray.900"
                            color="white"
                            _hover={{ bg: "gray.700" }}
                            onClick={() => handleSelectTemplate(tpl)}
                          >
                            Use template
                          </Button>
                        </Box>
                      </Box>

                      {/* Minimal Card Caption */}
                      <Flex justify="space-between" align="baseline" pt={2.5} px={0.5} gap={2}>
                        <Box minW={0}>
                          <Text fontSize="sm" fontWeight="600" noOfLines={1}>
                            {tpl.name}
                          </Text>
                          <Text fontSize="xs" color={mutedText}>
                            {tpl.columns === 1 ? "1-column" : "2-column"}
                            {tpl.hasPhoto ? " · Photo" : ""} · {tpl.style}
                          </Text>
                        </Box>
                        <HStack spacing={2} flexShrink={0}>
                          <Button
                            size="xs"
                            variant="ghost"
                            onClick={() => handleOpenPreview(tpl)}
                          >
                            Preview
                          </Button>
                          <Button
                            size="xs"
                            variant={isSelected ? "solid" : "outline"}
                            colorScheme="gray"
                            onClick={() => handleSelectTemplate(tpl)}
                          >
                            {isSelected ? "Active" : "Select"}
                          </Button>
                        </HStack>
                      </Flex>
                    </Box>
                  );
                })}
              </SimpleGrid>

              {/* Pagination Bar */}
              {totalPages > 1 && (
                <Flex justify="center" align="center" mt={10} gap={1.5} flexWrap="wrap">
                  <Button
                    size="xs"
                    variant="outline"
                    isDisabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    Prev
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      size="xs"
                      variant={page === currentPage ? "solid" : "ghost"}
                      bg={page === currentPage ? "gray.900" : undefined}
                      color={page === currentPage ? "white" : undefined}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </Button>
                  ))}
                  <Button
                    size="xs"
                    variant="outline"
                    isDisabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                  >
                    Next
                  </Button>
                </Flex>
              )}
            </>
          )}
        </Box>
      </Box>

      {/* Full Live Preview & Zoom Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="4xl" scrollBehavior="inside">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <Flex justify="space-between" align="center" pr={8} flexWrap="wrap" gap={3}>
              <Box>
                <Text fontWeight="bold" fontSize="md">{previewTemplate?.name}</Text>
                <Text fontSize="xs" color={mutedText} fontWeight="normal">
                  {previewTemplate?.columns}-column · {previewTemplate?.style}
                  {previewTemplate?.hasPhoto ? " · Photo" : ""}
                </Text>
              </Box>
              <HStack spacing={1.5}>
                {[0.7, 0.85, 1].map((z) => (
                  <Button
                    key={z}
                    size="xs"
                    variant={zoomScale === z ? "solid" : "outline"}
                    onClick={() => setZoomScale(z)}
                  >
                    {Math.round(z * 100)}%
                  </Button>
                ))}
              </HStack>
            </Flex>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody bg="gray.100" p={6}>
            <VStack spacing={4}>
              <HStack spacing={2} bg="white" px={4} py={2} borderRadius="full" boxShadow="sm" flexWrap="wrap">
                <Text fontSize="xs" fontWeight="600" color="gray.700">
                  Color:
                </Text>
                {COLOR_SWATCHES.map((swatch) => {
                  const activeCol = previewTemplate ? getTemplateColor(previewTemplate) : accentColor;
                  const isActive = activeCol === swatch.value;
                  return (
                    <Box
                      key={swatch.value}
                      title={swatch.name}
                      bg={swatch.value}
                      className={`zety-swatch ${isActive ? "zety-swatch-active" : ""}`}
                      onClick={() => handleSwatchSelect(swatch.value)}
                    >
                      {isActive && <CheckIcon color="white" boxSize={2.5} />}
                    </Box>
                  );
                })}
              </HStack>

              <Box
                bg="white"
                boxShadow="lg"
                overflow="auto"
                maxW="100%"
                p={2}
                borderRadius="sm"
              >
                <Box
                  style={{
                    transform: `scale(${zoomScale})`,
                    transformOrigin: "top center",
                    width: "790px",
                  }}
                >
                  {previewTemplate &&
                    renderThemeComponent(
                      previewTemplate.id,
                      getPreviewDataForTemplate(previewTemplate),
                      getTemplateColor(previewTemplate),
                      null,
                      allTemplates
                    )}
                </Box>
              </Box>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Close
            </Button>
            {previewTemplate && (
              <Button
                bg="gray.900"
                color="white"
                _hover={{ bg: "gray.700" }}
                onClick={() => {
                  onClose();
                  handleSelectTemplate(previewTemplate);
                }}
              >
                Use this template
              </Button>
            )}
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
