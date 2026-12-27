import { useContext } from "react";
import {
  Box,
  Flex,
  HStack,
  useColorMode,
  useColorModeValue,
  Button,
  IconButton,
  Text,
} from "@chakra-ui/react";
import { MoonIcon, SunIcon } from "@chakra-ui/icons";
import { Link as ReachLink, useLocation } from "react-router-dom";
import logo from "./../../Assets/logo.png";
import ResumeContext from "../../Context/ResumeContext";

export default function Navbar() {
  const { colorMode, toggleColorMode } = useColorMode();
  const { setShowComponent, setSelectBtn } = useContext(ResumeContext);
  const location = useLocation();
  const navBg = useColorModeValue("white", "gray.900");
  const borderCol = useColorModeValue("gray.200", "gray.800");
  const activeColor = useColorModeValue("gray.900", "white");
  const mutedColor = useColorModeValue("gray.500", "gray.400");

  const handleGoHome = () => {
    setShowComponent(false);
    setSelectBtn(true);
  };

  const navItems = [
    { to: "/", label: "Home", onClick: handleGoHome },
    { to: "/questionnaire", label: "Resume Form" },
    { to: "/templates", label: "Templates" },
  ];

  return (
    <Box id="navbar" bg={navBg} borderBottom="1px solid" borderColor={borderCol} px={{ base: 4, md: 8 }} py={2.5}>
      <Flex maxW="1280px" mx="auto" minH={11} alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={3}>
        <ReachLink to="/" onClick={handleGoHome}>
          <HStack spacing={2.5} alignItems="center">
            <img style={{ height: "34px" }} className="logo" src={logo} alt="IMUHB logo" />
            <Text fontWeight="700" fontSize="lg" letterSpacing="-0.02em">
              IMUHB
            </Text>
          </HStack>
        </ReachLink>

        <HStack spacing={{ base: 4, md: 6 }} alignItems="center" flexWrap="wrap">
          <HStack as="nav" spacing={{ base: 4, md: 6 }} flexWrap="wrap">
            {navItems.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Button
                  key={item.to}
                  as={ReachLink}
                  to={item.to}
                  onClick={item.onClick}
                  variant="link"
                  size="sm"
                  fontWeight={isActive ? "600" : "500"}
                  color={isActive ? activeColor : mutedColor}
                  borderBottom={isActive ? "2px solid" : "2px solid transparent"}
                  borderColor={isActive ? activeColor : "transparent"}
                  borderRadius="0"
                  py={1}
                  _hover={{ textDecoration: "none", color: activeColor }}
                >
                  {item.label}
                </Button>
              );
            })}
          </HStack>
          <IconButton
            size="sm"
            variant="ghost"
            onClick={toggleColorMode}
            aria-label="Toggle color mode"
            icon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
          />
        </HStack>
      </Flex>
    </Box>
  );
}
