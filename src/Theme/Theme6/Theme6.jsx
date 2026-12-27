import React, { useContext } from "react";
import { Box, Heading, Text, HStack, Badge } from "@chakra-ui/react";
import ResumeContext from "../../Context/ResumeContext";

const Theme6 = ({ componentRef, themeData, accentColor: propColor }) => {
  const { checkProj, checkWork, checkAward, accentColor: ctxColor } = useContext(ResumeContext);
  const color = propColor || ctxColor || "#673ab7";

  const { name, address, phone, email, profile, summary, skill } = themeData.personalData;
  const { projectTitles, projectDesc } = themeData.projectData;
  const { educationTitles, educationDesc } = themeData.educationData;
  const { workTitles, workDesc } = themeData.workData;
  const { awards } = themeData.awardData;

  return (
    <Box id="section-to-print" ref={componentRef}>
      <Box bg="white" color="gray.800" border="1px solid" borderColor="gray.200" minH="820px">
        <Box h="10px" bg={color} />
        <Box p={7}>
          <Box borderBottom="2px solid" borderColor={color} pb={4} mb={4}>
            <Heading as="h1" size="xl" color={color}>
              {name}
            </Heading>
            <Text fontWeight="600" fontSize="md" color="gray.700" mt={1}>
              {profile}
            </Text>
            <HStack spacing={4} fontSize="xs" color="gray.600" mt={2} flexWrap="wrap">
              <Text>{address}</Text>
              <Text>•</Text>
              <Text>{email}</Text>
              <Text>•</Text>
              <Text>{phone}</Text>
            </HStack>
          </Box>

          <Box mb={4}>
            <Heading as="h3" size="sm" color={color} textTransform="uppercase" mb={1}>
              Summary
            </Heading>
            <Text fontSize="sm" color="gray.700">
              {summary}
            </Text>
          </Box>

          <Box mb={4}>
            <Heading as="h3" size="sm" color={color} textTransform="uppercase" mb={2}>
              Skills
            </Heading>
            <Box display="flex" flexWrap="wrap" gap={1.5}>
              {(skill || "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
                .map((item, idx) => (
                  <Badge key={idx} bg={`${color}18`} color={color} px={2} py={0.5} borderRadius="sm">
                    {item}
                  </Badge>
                ))}
            </Box>
          </Box>

          {!checkWork && (
            <Box mb={4}>
              <Heading as="h3" size="sm" color={color} textTransform="uppercase" mb={2}>
                Experience
              </Heading>
              {Object.entries(workTitles).map(([, title], index) => {
                if (!title) return null;
                const descEntry = Object.entries(workDesc)[index];
                return (
                  <Box key={index} pl={3} borderLeft="2px solid" borderColor={color} mb={3}>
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

          <Box mb={4}>
            <Heading as="h3" size="sm" color={color} textTransform="uppercase" mb={2}>
              Education
            </Heading>
            {Object.entries(educationTitles).map(([, title], index) => {
              if (!title) return null;
              const descEntry = Object.entries(educationDesc)[index];
              return (
                <Box key={index} pl={3} borderLeft="2px solid" borderColor={color} mb={3}>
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
            <Box mb={4}>
              <Heading as="h3" size="sm" color={color} textTransform="uppercase" mb={2}>
                Projects
              </Heading>
              {Object.entries(projectTitles).map(([, title], index) => {
                if (!title) return null;
                const descEntry = Object.entries(projectDesc)[index];
                return (
                  <Box key={index} pl={3} borderLeft="2px solid" borderColor={color} mb={3}>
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
              <Heading as="h3" size="sm" color={color} textTransform="uppercase" mb={2}>
                Certifications & Awards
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

export default Theme6;
