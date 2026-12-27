import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import { MemoryRouter } from "react-router-dom";
import ResumeState from "../../Context/ResumeState";
import Questionnaire from "./Questionnaire";

function renderQuestionnaire() {
  return render(
    <ChakraProvider>
      <MemoryRouter>
        <ResumeState>
          <Questionnaire />
        </ResumeState>
      </MemoryRouter>
    </ChakraProvider>
  );
}

describe("Questionnaire free section navigation and final validation", () => {
  beforeEach(() => {
    window.scrollTo = jest.fn();
    localStorage.clear();
  });

  test("allows switching freely across sections without blocking, then validates required fields on Generate Resume", () => {
    renderQuestionnaire();

    // Jump straight from Step 1 to Step 8 without filling Step 1
    fireEvent.click(screen.getByRole("button", { name: /8\. Design/i }));
    expect(screen.getByText(/Step 8 of 8/i)).toBeInTheDocument();

    // Try to submit at the end
    fireEvent.click(screen.getByRole("button", { name: /Generate Resume/i }));

    // Should block submission, jump back to first incomplete step (Step 1), and show missing sections alert
    expect(screen.getByText(/Step 1 of 8/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Important fields are still missing before generating your resume/i)
    ).toBeInTheDocument();
  });
});
