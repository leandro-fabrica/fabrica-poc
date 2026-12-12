import { describe, it, expect } from "vitest";
import { totalMensal } from "../src/assinaturas";

describe("totalMensal", () => {
  it("retorna zero para uma lista vazia", () => {
    expect(totalMensal([])).toBe(0);
  });

  it("soma os valores mensais e arredonda para duas casas decimais", () => {
    expect(
      totalMensal([
        { id: "1", nome: "Plano básico", valorMensal: 19.9, vencimentoDia: 10 },
        { id: "2", nome: "Plano premium", valorMensal: 39.9, vencimentoDia: 20 },
      ]),
    ).toBe(59.8);
  });

  it("lança erro quando algum valor mensal é negativo", () => {
    expect(() =>
      totalMensal([
        { id: "1", nome: "Plano inválido", valorMensal: -1, vencimentoDia: 10 },
      ]),
    ).toThrow(new Error("valorMensal inválido"));
  });
});
