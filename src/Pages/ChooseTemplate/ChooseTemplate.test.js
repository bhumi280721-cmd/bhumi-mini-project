import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import { MemoryRouter } from "react-router-dom";
import ResumeState from "../../Context/ResumeState";
import ChooseTemplate from "./ChooseTemplate";

function renderChooseTemplate() {
  return render(
    <ChakraProvider>
      <MemoryRouter>
        <ResumeState>
          <ChooseTemplate />
        </ResumeState>
      </MemoryRouter>
    </ChakraProvider>
  );
}

describe("ChooseTemplate page", () => {
  test("renders templates heading, filters, and first page of template cards without counts", () => {
    renderChooseTemplate();
    expect(screen.getAllByRole("heading", { level: 1 })[0]).toHaveTextContent(/^Resume Templates$/i);
    expect(screen.queryByText(/Showing/i)).not.toBeInTheDocument();
    expect(screen.getByText("ATS Classic")).toBeInTheDocument();
    expect(screen.getByText("Modern Split")).toBeInTheDocument();
  });

  test("filters templates by search query", () => {
    renderChooseTemplate();
    const searchInput = screen.getByPlaceholderText(/Search/i);
    fireEvent.change(searchInput, { target: { value: "Jake's Resume" } });
    expect(screen.getByText("Jake's Resume")).toBeInTheDocument();
    expect(screen.queryByText("ATS Classic")).not.toBeInTheDocument();
  });
});
