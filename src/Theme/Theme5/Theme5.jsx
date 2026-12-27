import React, { useContext } from "react";
import { Box, Heading, Text, Image, Badge, VStack } from "@chakra-ui/react";
import { ImLocation } from "react-icons/im";
import { GrMail } from "react-icons/gr";
import { BsFillTelephoneFill } from "react-icons/bs";
import ResumeContext from "../../Context/ResumeContext";

const Theme5 = ({ componentRef, themeData, accentColor: propColor }) => {
  const { checkProj, checkWork, checkAward, accentColor: ctxColor } = useContext(ResumeContext);
  const color = propColor || ctxColor || "#1a365d";

  const { name, address, phone, email, profile, profileImage, summary, skill } =
    themeData.personalData;
  const { projectTitles, projectDesc } = themeData.projectData;
  const { educationTitles, educationDesc } = themeData.educationData;
  const { workTitles, workDesc } = themeData.workData;
  const { awards } = themeData.awardData;

  return (
    <Box id="section-to-print" ref={componentRef}>
      <Box
        bg="white"
        color="gray.800"
        display="flex"
        minH="820px"
        boxShadow="sm"
        border="1px solid"
        borderColor="gray.200"
      >
        {/* Left Colored Sidebar */}
        <Box w="34%" bg={color} color="white" p={6}>
          <VStack spacing={4} align="stretch">
            <Box textAlign="center" mb={2}>
              <Image
                borderRadius="full"
                boxSize="110px"
                objectFit="cover"
                src={profileImage}
                alt="Profile"
                mx="auto"
                mb={3}
                border="3px solid rgba(255,255,255,0.6)"
              />
              <Heading as="h2" size="lg" lineHeight="1.2">
                {name}
              </Heading>
              <Text fontSize="sm" opacity={0.9} mt={1}>
                {profile}
              </Text>
            </Box>

            <Box borderTop="1px solid rgba(255,255,255,0.25)" pt={3}>
              <Heading as="h4" size="xs" textTransform="uppercase" letterSpacing="wider" mb={2}>
                Contact
              </Heading>
              <VStack align="start" spacing={2} fontSize="xs">
                <Text display="flex" alignItems="center" gap={2}>
                  <ImLocation /> {address}
                </Text>
                <Text display="flex" alignItems="center" gap={2} wordBreak="break-word">
                  <GrMail /> {email}
                </Text>
                <Text display="flex" alignItems="center" gap={2}>
                  <BsFillTelephoneFill /> {phone}
                </Text>
              </VStack>
            </Box>

            <Box borderTop="1px solid rgba(255,255,255,0.25)" pt={3}>
              <Heading as="h4" size="xs" textTransform="uppercase" letterSpacing="wider" mb={2}>
                Skills
              </Heading>
              <Box display="flex" flexWrap="wrap" gap={1.5}>
                {(skill || "")
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((item, idx) => (
                    <Badge
                      key={idx}
                      bg="rgba(255,255,255,0.18)"
                      color="white"
                      fontSize="0.7rem"
                      px={2}
                      py={0.5}
                      borderRadius="sm"
                    >
                      {item}
                    </Badge>
                  ))}
              </Box>
            </Box>
          </VStack>
        </Box>

        {/* Right Main Content */}
        <Box w="66%" p={6}>
          <Box mb={5}>
            <Heading
              as="h3"
              size="sm"
              color={color}
              borderBottom="2px solid"
              borderColor={color}
              pb={1}
              mb={2}
              textTransform="uppercase"
            >
              Professional Summary
            </Heading>
            <Text fontSize="sm" color="gray.700" lineHeight="1.6">
              {summary}
            </Text>
          </Box>

          {!checkWork && (
            <Box mb={5}>
              <Heading
                as="h3"
                size="sm"
                color={color}
                borderBottom="2px solid"
                borderColor={color}
                pb={1}
                mb={2}
                textTransform="uppercase"
              >
                Work Experience
              </Heading>
              {Object.entries(workTitles).map(([, title], index) => {
                if (!title) return null;
                const descEntry = Object.entries(workDesc)[index];
                return (
                  <Box key={index} mb={3}>
                    <Text fontWeight="bold" fontSize="sm">
                      {title}
                    </Text>
                    <Box as="ul" pl={4} fontSize="xs" color="gray.700">
                      {descEntry?.[1]
                        ?.split(",")
                        .map((d) => d.trim())
                        .filter(Boolean)
                        .map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                    </Box>
                  </Box>
                );
              })}
            </Box>
          )}

          <Box mb={5}>
            <Heading
              as="h3"
              size="sm"
              color={color}
              borderBottom="2px solid"
              borderColor={color}
              pb={1}
              mb={2}
              textTransform="uppercase"
            >
              Education
            </Heading>
            {Object.entries(educationTitles).map(([, title], index) => {
              if (!title) return null;
              const descEntry = Object.entries(educationDesc)[index];
              return (
                <Box key={index} mb={3}>
                  <Text fontWeight="bold" fontSize="sm">
                    {title}
                  </Text>
                  <Box as="ul" pl={4} fontSize="xs" color="gray.700">
                    {descEntry?.[1]
                      ?.split(",")
                      .map((d) => d.trim())
                      .filter(Boolean)
                      .map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                  </Box>
                </Box>
              );
            })}
          </Box>

          {!checkProj && (
            <Box mb={5}>
              <Heading
                as="h3"
                size="sm"
                color={color}
                borderBottom="2px solid"
                borderColor={color}
                pb={1}
                mb={2}
                textTransform="uppercase"
              >
                Projects
              </Heading>
              {Object.entries(projectTitles).map(([, title], index) => {
                if (!title) return null;
                const descEntry = Object.entries(projectDesc)[index];
                return (
                  <Box key={index} mb={3}>
                    <Text fontWeight="bold" fontSize="sm">
                      {title}
                    </Text>
                    <Box as="ul" pl={4} fontSize="xs" color="gray.700">
                      {descEntry?.[1]
                        ?.split(",")
                        .map((d) => d.trim())
                        .filter(Boolean)
                        .map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                    </Box>
                  </Box>
                );
              })}
            </Box>
          )}

          {!checkAward && awards && (
            <Box>
              <Heading
                as="h3"
                size="sm"
                color={color}
                borderBottom="2px solid"
                borderColor={color}
                pb={1}
                mb={2}
                textTransform="uppercase"
              >
                Certifications & Achievements
              </Heading>
              <Box as="ul" pl={4} fontSize="xs" color="gray.700">
                {awards
                  .split(",")
                  .map((a) => a.trim())
                  .filter(Boolean)
                  .map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Theme5;
