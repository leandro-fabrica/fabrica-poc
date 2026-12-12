import { describe, it, expect } from "vitest";
import { totalMensal } from "../src/assinaturas";

// Fixa o contrato do esqueleto. Os agentes substituem este teste ao implementar (T8).
describe("esqueleto", () => {
  it("totalMensal ainda não está implementado", () => {
    expect(() => totalMensal([])).toThrow("não implementado");
  });
});
