import {
  Flex,
  Container,
  Heading,
  Stack,
  Text,
  Button,
  Box,
  HStack,
  SimpleGrid,
  useColorModeValue,
} from "@chakra-ui/react";
import "./introduction.css";
import homeLogo from "./../../Assets/home-logo.png";
import { Image } from "@chakra-ui/react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import ResumeContext from "../../Context/ResumeContext";
import ThemeTemplateData from "../../db/ThemeTemplateData";
import { getPersonaForTemplate } from "../../db/samplePersonas";
import { renderThemeComponent, ScaledResumeSheet } from "../../Pages/ChooseTemplate/ChooseTemplate";
import { Helmet } from "react-helmet";

export default function Introduction() {
  const navigate = useNavigate();
  const { selectBtn, setCurrentTheme, showComponent, setShowComponent, themeData, setThemeData } =
    useContext(ResumeContext);

  const pageBg = useColorModeValue("#fafafa", "gray.900");
  const mutedText = useColorModeValue("gray.600", "gray.400");
  const featuredTemplates = ThemeTemplateData.slice(0, 6);

  const handleUseFeatured = (tpl) => {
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
  };

  const showTheme = (e) => {
    setShowComponent(!showComponent);
    setCurrentTheme(e.target.id);
  };

  return (
    <Box bg={pageBg}>
      <Helmet>
        <title>IMUHB - Resume Builder</title>
        <meta
          name="description"
          content="Build a resume on IMUHB. Fill out your details, choose a layout, and export a print-ready PDF."
        />
        <meta
          name="keywords"
          content="IMUHB, resume builder, resume templates, cv maker, download resume"
        />
        <meta name="robots" content="index,follow" />
        <meta property="og:type" content="website" />
      </Helmet>

      <Container
        py={{ base: 8, md: 14 }}
        justifyContent="space-between"
        flexDirection={{ base: "column", md: "row" }}
        display="flex"
        alignItems="center"
        maxW="1280px"
        gap={10}
      >
        <Stack
          width={{ base: "100%", md: "48%" }}
          textAlign={{ base: "center", md: "left" }}
          align={{ base: "center", md: "flex-start" }}
          spacing={6}
        >
          {selectBtn ? (
            <>
              <Heading
                fontWeight={700}
                fontSize={{ base: "3xl", sm: "4xl", md: "5xl" }}
                lineHeight="1.12"
                letterSpacing="-0.03em"
              >
                Your resume, cleanly formatted in minutes.
              </Heading>

              <Text color={mutedText} maxW="lg" fontSize="md" lineHeight="1.6">
                Fill out your background once, switch between single-column and two-column layouts anytime, and save a crisp PDF.
              </Text>

              <HStack spacing={3} pt={1} flexWrap="wrap" justify={{ base: "center", md: "flex-start" }}>
                <Button
                  onClick={() => navigate("/questionnaire")}
                  borderRadius="md"
                  px={6}
                  bg="gray.900"
                  color="white"
                  _hover={{ bg: "gray.700" }}
                >
                  Fill Resume Form
                </Button>
                <Button
                  onClick={() => navigate("/templates")}
                  borderRadius="md"
                  px={6}
                  variant="outline"
                >
                  Browse Templates
                </Button>
              </HStack>
            </>
          ) : (
            <Heading
              textAlign={{ base: "center", md: "start" }}
              fontWeight={700}
              fontSize={{ base: "3xl", sm: "4xl", md: "5xl" }}
              lineHeight="1.12"
            >
              Select a template
            </Heading>
          )}
        </Stack>

        {selectBtn ? (
          <Box maxW={{ base: "320px", md: "420px" }}>
            <Image src={homeLogo} alt="Resume illustration" />
          </Box>
        ) : (
          <Box maxW={{ base: "100%", md: "61%" }} className="templatesList">
            {ThemeTemplateData.map((item, index) => (
              <div key={index} className="template" onClick={showTheme}>
                <img id={item.id} src={item.imageSrc} alt={item.imageAlt} />
              </div>
            ))}
          </Box>
        )}
      </Container>

      {/* Featured Templates Section */}
      <Container maxW="1280px" pb={16} pt={4}>
        <Flex justify="space-between" align="baseline" mb={6} flexWrap="wrap" gap={3}>
          <Box>
            <Heading size="md" fontWeight="700" letterSpacing="-0.01em">
              Featured Templates
            </Heading>
            <Text color={mutedText} fontSize="sm">
              Pick a starting layout and customize colors or content in the editor.
            </Text>
          </Box>
          <Button size="sm" variant="link" color="gray.700" onClick={() => navigate("/templates")}>
            All templates →
          </Button>
        </Flex>

        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={7}>
          {featuredTemplates.map((tpl) => {
            const persona = getPersonaForTemplate(tpl.personaIndex || 0);
            return (
              <Box key={tpl.id}>
                <Box className="zety-paper-mat">
                  <ScaledResumeSheet>
                    {renderThemeComponent(tpl.id, persona, tpl.defaultColor)}
                  </ScaledResumeSheet>
                  <Box className="zety-preview-overlay">
                    <Button
                      size="sm"
                      bg="white"
                      color="gray.900"
                      _hover={{ bg: "gray.100" }}
                      onClick={() => navigate("/templates")}
                    >
                      Customize
                    </Button>
                    <Button
                      size="sm"
                      bg="gray.900"
                      color="white"
                      _hover={{ bg: "gray.700" }}
                      onClick={() => handleUseFeatured(tpl)}
                    >
                      Use template
                    </Button>
                  </Box>
                </Box>
                <Flex justify="space-between" align="baseline" pt={2.5} px={0.5}>
                  <Box>
                    <Text fontSize="sm" fontWeight="600">
                      {tpl.name}
                    </Text>
                    <Text fontSize="xs" color={mutedText}>
                      {tpl.columns === 1 ? "1-column" : "2-column"}
                      {tpl.hasPhoto ? " · Photo" : ""} · {tpl.style}
                    </Text>
                  </Box>
                  <Button size="xs" variant="outline" onClick={() => handleUseFeatured(tpl)}>
                    Select
                  </Button>
                </Flex>
              </Box>
            );
          })}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
