import ThemeTemplateData, { SOURCE_COLLECTIONS, getTemplateById } from "./ThemeTemplateData";
import { SAMPLE_PERSONAS, getPersonaForTemplate } from "./samplePersonas";

describe("ThemeTemplateData catalog", () => {
  test("contains at least 100 distinct templates", () => {
    expect(ThemeTemplateData.length).toBeGreaterThanOrEqual(100);
    const ids = new Set(ThemeTemplateData.map((t) => t.id));
    expect(ids.size).toBe(ThemeTemplateData.length);
  });

  test("every template resolves a valid source collection and realistic persona", () => {
    ThemeTemplateData.forEach((tpl) => {
      expect(SOURCE_COLLECTIONS).toContain(tpl.source);
      const found = getTemplateById(tpl.id);
      expect(found.id).toBe(tpl.id);
      const persona = getPersonaForTemplate(tpl.personaIndex);
      expect(persona.personalData.name).toBeTruthy();
    });
    expect(SAMPLE_PERSONAS.length).toBeGreaterThanOrEqual(10);
  });
});
