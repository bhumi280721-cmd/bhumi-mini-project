import { React, useContext } from "react";
import Introduction from "../../Components/Intro/Introduction";
import ResumeContext from "../../Context/ResumeContext";
import BuilderArea from "../BuilderArea";
import { renderThemeComponent } from "../ChooseTemplate/ChooseTemplate";

const Home = () => {
  const { currentTheme, showComponent, themeData, componentRef, accentColor, allTemplates } =
    useContext(ResumeContext);

  return (
    <>
      {!showComponent && <Introduction />}
      {showComponent && (
        <BuilderArea
          theme={renderThemeComponent(
            currentTheme,
            themeData,
            accentColor,
            componentRef,
            allTemplates
          )}
        />
      )}
    </>
  );
};

export default Home;
