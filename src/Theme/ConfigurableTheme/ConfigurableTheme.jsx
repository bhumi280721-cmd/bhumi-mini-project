import React, { useContext } from "react";
import { Box, Heading, Text, Image, Badge, HStack, VStack, SimpleGrid, Flex } from "@chakra-ui/react";
import { ImLocation } from "react-icons/im";
import { GrMail } from "react-icons/gr";
import { BsFillTelephoneFill } from "react-icons/bs";
import ResumeContext from "../../Context/ResumeContext";

function splitList(str) {
  return (str || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function EntryList({ titles, descs, accentColor, bulletStyle = "disc", compact = false }) {
  const entries = Object.entries(titles || {}).filter(([, title]) => Boolean(title));
  if (entries.length === 0) return null;

  return (
    <Box>
      {entries.map(([, title], index) => {
        const descEntry = Object.entries(descs || {})[index];
        const bullets = splitList(descEntry?.[1]);
        return (
          <Box key={index} mb={compact ? 2.5 : 3.5}>
            <Text fontWeight="700" fontSize={compact ? "13px" : "14px"} color="gray.900">
              {title}
            </Text>
            {bullets.length > 0 && (
              <Box
                as="ul"
                pl={4}
                mt={1}
                style={{ listStyleType: bulletStyle }}
                fontSize={compact ? "11.5px" : "12.5px"}
                color="gray.700"
                lineHeight="1.45"
              >
                {bullets.map((line, i) => (
                  <li key={i} style={{ marginBottom: "2px", borderColor: accentColor }}>
                    {line}
                  </li>
                ))}
              </Box>
            )}
          </Box>
        );
      })}
    </Box>
  );
}

function SectionTitle({ title, variant, color }) {
  if (variant === "jakes" || variant === "harvard") {
    return (
      <Heading
        as="h3"
        size="xs"
        textTransform="uppercase"
        letterSpacing="1px"
        color={variant === "harvard" ? "gray.900" : color}
        borderBottom="1.5px solid"
        borderColor={variant === "harvard" ? "gray.800" : color}
        pb={1}
        mb={2}
      >
        {title}
      </Heading>
    );
  }
  if (variant === "ribbon") {
    return (
      <Heading
        as="h3"
        size="xs"
        bg={`${color}20`}
        borderLeft={`4px solid ${color}`}
        color={color}
        px={3}
        py={1.5}
        mb={2.5}
        textTransform="uppercase"
        letterSpacing="0.8px"
      >
        {title}
      </Heading>
    );
  }
  return (
    <Heading
      as="h3"
      size="xs"
      color={color}
      borderBottom="2px solid"
      borderColor={`${color}55`}
      pb={1}
      mb={2}
      textTransform="uppercase"
      letterSpacing="0.8px"
    >
      {title}
    </Heading>
  );
}

const ConfigurableTheme = ({ componentRef, themeData, accentColor: propColor, templateConfig }) => {
  const { checkProj, checkWork, checkAward, accentColor: ctxColor } = useContext(ResumeContext);
  const color = propColor || ctxColor || templateConfig?.defaultColor || "#2b6cb0";

  const layout = templateConfig?.layoutVariant || "ats-classic";
  const fontFamily = templateConfig?.fontFamily || "Inter, system-ui, sans-serif";
  const hasPhoto = Boolean(templateConfig?.hasPhoto);
  const photoShape = templateConfig?.photoShape || "full";

  const { name, address, phone, email, profile, profileImage, summary, skill } =
    themeData.personalData;
  const { projectTitles, projectDesc } = themeData.projectData;
  const { educationTitles, educationDesc } = themeData.educationData;
  const { workTitles, workDesc } = themeData.workData;
  const { awards } = themeData.awardData;

  const skillsList = splitList(skill);
  const awardsList = splitList(awards);
  const showProjects = !checkProj && Object.values(projectTitles || {}).some(Boolean);
  const showWork = !checkWork && Object.values(workTitles || {}).some(Boolean);
  const showAwards = !checkAward && awardsList.length > 0;

  // 1. SIDEBAR LEFT DARK (Cascade / Stockholm / Novorésumé Sidebar)
  if (layout === "sidebar-left-dark") {
    return (
      <Box id="section-to-print" ref={componentRef} style={{ fontFamily }}>
        <Box bg="white" color="gray.800" display="flex" minH="920px" border="1px solid #e2e8f0">
          <Box w="33%" bg={color} color="white" p={6}>
            <VStack spacing={4} align="stretch">
              {hasPhoto && (
                <Image
                  borderRadius={photoShape}
                  boxSize="112px"
                  objectFit="cover"
                  src={profileImage}
                  alt={name}
                  mx="auto"
                  border="3px solid rgba(255,255,255,0.7)"
                />
              )}
              <Box textAlign={hasPhoto ? "center" : "left"}>
                <Heading as="h1" size="lg" lineHeight="1.15">
                  {name}
                </Heading>
                <Text fontSize="xs" opacity={0.9} mt={1.5}>
                  {profile}
                </Text>
              </Box>
              <Box borderTop="1px solid rgba(255,255,255,0.28)" pt={3}>
                <Text fontSize="xs" fontWeight="700" textTransform="uppercase" mb={2}>
                  Contact
                </Text>
                <VStack align="start" spacing={1.5} fontSize="11.5px">
                  <Text display="flex" alignItems="center" gap={2}><ImLocation /> {address}</Text>
                  <Text display="flex" alignItems="center" gap={2} wordBreak="break-word"><GrMail /> {email}</Text>
                  <Text display="flex" alignItems="center" gap={2}><BsFillTelephoneFill /> {phone}</Text>
                </VStack>
              </Box>
              <Box borderTop="1px solid rgba(255,255,255,0.28)" pt={3}>
                <Text fontSize="xs" fontWeight="700" textTransform="uppercase" mb={2}>
                  Skills
                </Text>
                <Flex wrap="wrap" gap={1.5}>
                  {skillsList.map((s, idx) => (
                    <Badge key={idx} bg="rgba(255,255,255,0.18)" color="white" fontSize="10px" px={2} py={0.5}>
                      {s}
                    </Badge>
                  ))}
                </Flex>
              </Box>
            </VStack>
          </Box>
          <Box w="67%" p={6}>
            {summary && (
              <Box mb={4}>
                <SectionTitle title="Professional Summary" color={color} />
                <Text fontSize="12.5px" color="gray.700" lineHeight="1.55">{summary}</Text>
              </Box>
            )}
            {showWork && (
              <Box mb={4}>
                <SectionTitle title="Work Experience" color={color} />
                <EntryList titles={workTitles} descs={workDesc} accentColor={color} />
              </Box>
            )}
            <Box mb={4}>
              <SectionTitle title="Education" color={color} />
              <EntryList titles={educationTitles} descs={educationDesc} accentColor={color} />
            </Box>
            {showProjects && (
              <Box mb={4}>
                <SectionTitle title="Projects" color={color} />
                <EntryList titles={projectTitles} descs={projectDesc} accentColor={color} />
              </Box>
            )}
            {showAwards && (
              <Box>
                <SectionTitle title="Certifications & Awards" color={color} />
                <Box as="ul" pl={4} fontSize="12px" color="gray.700">
                  {awardsList.map((a, i) => <li key={i}>{a}</li>)}
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    );
  }

  // 2. SIDEBAR RIGHT LIGHT (Cubic / Enfold / Modern Two-Col)
  if (layout === "sidebar-right-light") {
    return (
      <Box id="section-to-print" ref={componentRef} style={{ fontFamily }}>
        <Box bg="white" color="gray.800" minH="920px" border="1px solid #e2e8f0">
          <Box h="8px" bg={color} />
          <Box display="flex">
            <Box w="65%" p={6}>
              <Heading as="h1" size="xl" color={color}>{name}</Heading>
              <Text fontSize="sm" fontWeight="600" color="gray.600" mt={1} mb={3}>{profile}</Text>
              {summary && (
                <Box mb={4}>
                  <SectionTitle title="Profile" color={color} />
                  <Text fontSize="12.5px" color="gray.700" lineHeight="1.55">{summary}</Text>
                </Box>
              )}
              {showWork && (
                <Box mb={4}>
                  <SectionTitle title="Experience" color={color} />
                  <EntryList titles={workTitles} descs={workDesc} accentColor={color} />
                </Box>
              )}
              {showProjects && (
                <Box mb={4}>
                  <SectionTitle title="Key Projects" color={color} />
                  <EntryList titles={projectTitles} descs={projectDesc} accentColor={color} />
                </Box>
              )}
              <Box>
                <SectionTitle title="Education" color={color} />
                <EntryList titles={educationTitles} descs={educationDesc} accentColor={color} />
              </Box>
            </Box>
            <Box w="35%" bg={`${color}12`} p={6} minH="912px">
              {hasPhoto && (
                <Image
                  borderRadius={photoShape}
                  boxSize="110px"
                  objectFit="cover"
                  src={profileImage}
                  alt={name}
                  mx="auto"
                  mb={4}
                  border={`3px solid ${color}`}
                />
              )}
              <Box mb={5}>
                <SectionTitle title="Contact" color={color} />
                <VStack align="start" spacing={1.5} fontSize="11.5px" color="gray.700">
                  <Text>{address}</Text>
                  <Text wordBreak="break-word">{email}</Text>
                  <Text>{phone}</Text>
                </VStack>
              </Box>
              <Box mb={5}>
                <SectionTitle title="Skills" color={color} />
                <Flex wrap="wrap" gap={1.5}>
                  {skillsList.map((s, idx) => (
                    <Badge key={idx} bg={color} color="white" fontSize="10px" px={2} py={0.5}>
                      {s}
                    </Badge>
                  ))}
                </Flex>
              </Box>
              {showAwards && (
                <Box>
                  <SectionTitle title="Achievements" color={color} />
                  <Box as="ul" pl={4} fontSize="11.5px" color="gray.700">
                    {awardsList.map((a, i) => <li key={i}>{a}</li>)}
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    );
  }

  // 3. TOP BANNER HEADER (Novorésumé Executive / Kickresume / Canva Bold)
  if (layout === "top-banner") {
    return (
      <Box id="section-to-print" ref={componentRef} style={{ fontFamily }}>
        <Box bg="white" color="gray.800" minH="920px" border="1px solid #e2e8f0">
          <Box bg={color} color="white" p={6} display="flex" justifyContent="space-between" alignItems="center" gap={4}>
            <Box flex="1">
              <Heading as="h1" size="xl">{name}</Heading>
              <Text fontSize="sm" opacity={0.95} mt={1}>{profile}</Text>
              <HStack spacing={4} fontSize="xs" mt={3} opacity={0.9} flexWrap="wrap">
                <Text>{address}</Text>
                <Text>•</Text>
                <Text>{email}</Text>
                <Text>•</Text>
                <Text>{phone}</Text>
              </HStack>
            </Box>
            {hasPhoto && (
              <Image
                borderRadius={photoShape}
                boxSize="96px"
                objectFit="cover"
                src={profileImage}
                alt={name}
                border="3px solid white"
              />
            )}
          </Box>
          <Box p={6}>
            {summary && (
              <Box mb={4} p={3} bg={`${color}10`} borderLeft={`4px solid ${color}`}>
                <Text fontSize="12.5px" color="gray.800" lineHeight="1.55">{summary}</Text>
              </Box>
            )}
            <SimpleGrid columns={2} spacing={6}>
              <Box>
                {showWork && (
                  <Box mb={4}>
                    <SectionTitle title="Experience" color={color} />
                    <EntryList titles={workTitles} descs={workDesc} accentColor={color} />
                  </Box>
                )}
                {showProjects && (
                  <Box>
                    <SectionTitle title="Projects" color={color} />
                    <EntryList titles={projectTitles} descs={projectDesc} accentColor={color} />
                  </Box>
                )}
              </Box>
              <Box>
                <Box mb={4}>
                  <SectionTitle title="Education" color={color} />
                  <EntryList titles={educationTitles} descs={educationDesc} accentColor={color} />
                </Box>
                <Box mb={4}>
                  <SectionTitle title="Skills" color={color} />
                  <Flex wrap="wrap" gap={1.5}>
                    {skillsList.map((s, idx) => (
                      <Badge key={idx} bg={`${color}1A`} color={color} fontSize="10.5px" px={2} py={0.5}>
                        {s}
                      </Badge>
                    ))}
                  </Flex>
                </Box>
                {showAwards && (
                  <Box>
                    <SectionTitle title="Certifications & Awards" color={color} />
                    <Box as="ul" pl={4} fontSize="12px" color="gray.700">
                      {awardsList.map((a, i) => <li key={i}>{a}</li>)}
                    </Box>
                  </Box>
                )}
              </Box>
            </SimpleGrid>
          </Box>
        </Box>
      </Box>
    );
  }

  // 4. SWISS MINIMAL / TIMELINE / CARD SECTIONS (2-column asymmetric or timeline)
  if (layout === "swiss-minimal" || layout === "timeline") {
    const isTimeline = layout === "timeline";
    return (
      <Box id="section-to-print" ref={componentRef} style={{ fontFamily }}>
        <Box bg="white" color="gray.800" minH="920px" p={7} border="1px solid #e2e8f0">
          <Box display="flex" justifyContent="space-between" alignItems="center" borderBottom={`3px solid ${color}`} pb={4} mb={5}>
            <Box>
              <Heading as="h1" size="xl" color={color}>{name}</Heading>
              <Text fontSize="sm" fontWeight="600" color="gray.700" mt={1}>{profile}</Text>
              <HStack spacing={3} fontSize="xs" color="gray.600" mt={2} flexWrap="wrap">
                <Text>{address}</Text>
                <Text>|</Text>
                <Text>{email}</Text>
                <Text>|</Text>
                <Text>{phone}</Text>
              </HStack>
            </Box>
            {hasPhoto && (
              <Image borderRadius={photoShape} boxSize="86px" objectFit="cover" src={profileImage} alt={name} />
            )}
          </Box>

          <Box display="grid" gridTemplateColumns="155px 1fr" rowGap={4} columnGap={5}>
            {summary && (
              <>
                <Text fontSize="xs" fontWeight="700" textTransform="uppercase" color={color}>Summary</Text>
                <Text fontSize="12.5px" color="gray.700" lineHeight="1.55">{summary}</Text>
              </>
            )}
            {showWork && (
              <>
                <Text fontSize="xs" fontWeight="700" textTransform="uppercase" color={color}>Experience</Text>
                <Box pl={isTimeline ? 3 : 0} borderLeft={isTimeline ? `2px solid ${color}` : "none"}>
                  <EntryList titles={workTitles} descs={workDesc} accentColor={color} />
                </Box>
              </>
            )}
            <Text fontSize="xs" fontWeight="700" textTransform="uppercase" color={color}>Education</Text>
            <Box pl={isTimeline ? 3 : 0} borderLeft={isTimeline ? `2px solid ${color}` : "none"}>
              <EntryList titles={educationTitles} descs={educationDesc} accentColor={color} />
            </Box>
            {showProjects && (
              <>
                <Text fontSize="xs" fontWeight="700" textTransform="uppercase" color={color}>Projects</Text>
                <Box pl={isTimeline ? 3 : 0} borderLeft={isTimeline ? `2px solid ${color}` : "none"}>
                  <EntryList titles={projectTitles} descs={projectDesc} accentColor={color} />
                </Box>
              </>
            )}
            <Text fontSize="xs" fontWeight="700" textTransform="uppercase" color={color}>Skills</Text>
            <Flex wrap="wrap" gap={1.5}>
              {skillsList.map((s, idx) => (
                <Badge key={idx} bg={`${color}18`} color={color} fontSize="10.5px" px={2} py={0.5}>{s}</Badge>
              ))}
            </Flex>
            {showAwards && (
              <>
                <Text fontSize="xs" fontWeight="700" textTransform="uppercase" color={color}>Achievements</Text>
                <Box as="ul" pl={4} fontSize="12px" color="gray.700">
                  {awardsList.map((a, i) => <li key={i}>{a}</li>)}
                </Box>
              </>
            )}
          </Box>
        </Box>
      </Box>
    );
  }

  // 5. JAKE'S LATEX / HARVARD EXEC / ATS CLASSIC / RIBBON (1-Column Clean ATS Layouts)
  const isJakes = layout === "jakes-latex";
  const isHarvard = layout === "harvard-exec";
  const titleVariant = isJakes ? "jakes" : isHarvard ? "harvard" : "ribbon";

  return (
    <Box id="section-to-print" ref={componentRef} style={{ fontFamily }}>
      <Box bg="white" color="gray.900" minH="920px" p={7} border="1px solid #e2e8f0">
        <Box textAlign="center" mb={4}>
          {hasPhoto && (
            <Image
              borderRadius={photoShape}
              boxSize="80px"
              objectFit="cover"
              src={profileImage}
              alt={name}
              mx="auto"
              mb={2}
            />
          )}
          <Heading as="h1" size="xl" color={isHarvard ? "gray.900" : color}>
            {name}
          </Heading>
          <Text fontSize="xs" color="gray.600" mt={1}>
            {address} • {email} • {phone}
          </Text>
          <Text fontSize="xs" fontWeight="600" color={isHarvard ? "gray.800" : color} mt={0.5}>
            {profile}
          </Text>
        </Box>

        {summary && !isHarvard && (
          <Box mb={3.5}>
            <SectionTitle title="Summary" variant={titleVariant} color={color} />
            <Text fontSize="12px" color="gray.700" lineHeight="1.5">{summary}</Text>
          </Box>
        )}

        {isHarvard && (
          <Box mb={3.5}>
            <SectionTitle title="Education" variant={titleVariant} color={color} />
            <EntryList titles={educationTitles} descs={educationDesc} accentColor={color} compact />
          </Box>
        )}

        {showWork && (
          <Box mb={3.5}>
            <SectionTitle title="Experience" variant={titleVariant} color={color} />
            <EntryList titles={workTitles} descs={workDesc} accentColor={color} compact={isJakes || isHarvard} />
          </Box>
        )}

        {!isHarvard && (
          <Box mb={3.5}>
            <SectionTitle title="Education" variant={titleVariant} color={color} />
            <EntryList titles={educationTitles} descs={educationDesc} accentColor={color} compact={isJakes} />
          </Box>
        )}

        {showProjects && (
          <Box mb={3.5}>
            <SectionTitle title="Projects" variant={titleVariant} color={color} />
            <EntryList titles={projectTitles} descs={projectDesc} accentColor={color} compact={isJakes || isHarvard} />
          </Box>
        )}

        <Box mb={3.5}>
          <SectionTitle title="Technical Skills" variant={titleVariant} color={color} />
          <Text fontSize="12px" color="gray.800" lineHeight="1.5">
            {skillsList.join(" • ")}
          </Text>
        </Box>

        {showAwards && (
          <Box>
            <SectionTitle title="Certifications & Achievements" variant={titleVariant} color={color} />
            <Box as="ul" pl={4} fontSize="12px" color="gray.700">
              {awardsList.map((a, i) => <li key={i}>{a}</li>)}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ConfigurableTheme;
