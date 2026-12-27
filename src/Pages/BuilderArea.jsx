import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Flex, HStack, Text, useToast } from "@chakra-ui/react";
import { CheckIcon } from "@chakra-ui/icons";
import UserDataCollect from "../Components/UserDataCollect/UserDataCollect";
import "./BuilderArea.css";
import Footer from "../Components/Footer/Footer";
import ResumeContext from "../Context/ResumeContext";
import PropagateLoader from "react-spinners/PropagateLoader";
import { COLOR_SWATCHES } from "../db/ThemeTemplateData";
import { saveResumeToServer } from "../utils/adminApi";

const BuilderArea = (props) => {
  const navigate = useNavigate();
  const toast = useToast();
  const { loading, handlePrint, accentColor, setAccentColor, themeData, currentTheme } =
    useContext(ResumeContext);

  const handleSaveAndPrint = () => {
    saveResumeToServer({ themeData, currentTheme, accentColor });
    handlePrint();
  };

  const handleSaveToLibrary = async () => {
    const res = await saveResumeToServer({ themeData, currentTheme, accentColor });
    toast({
      title: res?.ok ? "Saved to IMUHB Resume Library" : "Saved locally",
      description: res?.ok
        ? "This resume is now available in the Admin portal for job matching."
        : "Saved in browser storage (start Admin server to sync to backend).",
      status: res?.ok ? "success" : "info",
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <>
      {loading && <PropagateLoader id="spinner" color="#319795" size={30} />}

      <Flex
        justify="center"
        align="center"
        gap={3}
        mt={4}
        mx={4}
        flexWrap="wrap"
      >
        <Text fontSize="sm" fontWeight="600">
          Accent Color:
        </Text>
        <HStack spacing={2}>
          {COLOR_SWATCHES.map((swatch) => {
            const isActive = accentColor === swatch.value;
            return (
              <Box
                key={swatch.value}
                title={swatch.name}
                onClick={() => setAccentColor(swatch.value)}
                w="24px"
                h="24px"
                borderRadius="full"
                bg={swatch.value}
                cursor="pointer"
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                boxShadow={isActive ? "0 0 0 2px #fff, 0 0 0 4px #2b6cb0" : "none"}
              >
                {isActive && <CheckIcon color="white" boxSize={2.5} />}
              </Box>
            );
          })}
        </HStack>
      </Flex>

      <div id="main-box" className="d-flex justify-content-between flex-wrap mt-4 mx-2">
        <UserDataCollect />
        <div id="theme-box-border">{props.theme}</div>
      </div>
      <div className="d-flex flex-wrap justify-content-center">
        <Button className="mx-2 my-5" colorScheme={"teal"} variant={"solid"} onClick={handleSaveAndPrint}>
          Print / Download PDF
        </Button>
        <Button className="mx-2 my-5" colorScheme={"green"} variant={"outline"} onClick={handleSaveToLibrary}>
          Save Resume
        </Button>
        <Button
          className="mx-2 my-5"
          colorScheme={"purple"}
          variant={"outline"}
          onClick={() => navigate("/questionnaire")}
        >
          Edit Questionnaire
        </Button>
        <Button
          className="mx-2 my-5"
          colorScheme={"blue"}
          variant={"outline"}
          onClick={() => navigate("/templates")}
        >
          Select Another Template
        </Button>
      </div>
      <Footer />
    </>
  );
};

export default BuilderArea;
