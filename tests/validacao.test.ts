import { describe, expect, it } from "vitest";
import { formatarBRL, validarEntrada } from "../src/validacao";

const ok = { nome: "Netflix", valor: "39,90", dia: "10" };

describe("validarEntrada", () => {
  it("aceita entrada válida e normaliza", () => {
    expect(validarEntrada({ nome: "  Netflix ", valor: "39,90", dia: "10" })).toEqual({
      ok: true,
      assinatura: { nome: "Netflix", valorMensal: 39.9, vencimentoDia: 10 },
    });
  });
  it("rejeita nome vazio ou longo", () => {
    expect(validarEntrada({ ...ok, nome: "  " }).ok).toBe(false);
    expect(validarEntrada({ ...ok, nome: "x".repeat(61) }).ok).toBe(false);
  });
  it.each(["", "abc", "-5", "0", "1e3", "10,999", "Infinity"])("rejeita valor %j", (valor) => {
    expect(validarEntrada({ ...ok, valor }).ok).toBe(false);
  });
  it.each(["", "0", "32", "1.5", "-1", "abc"])("rejeita dia %j", (dia) => {
    expect(validarEntrada({ ...ok, dia }).ok).toBe(false);
  });
  it("mantém HTML como texto (sem sanitizar; render usa textContent)", () => {
    const r = validarEntrada({ ...ok, nome: "<img src=x onerror=alert(1)>" });
    expect(r.ok && r.assinatura.nome).toBe("<img src=x onerror=alert(1)>");
  });
});

describe("formatarBRL", () => {
  it("formata em reais", () => {
    expect(formatarBRL(1234.5).replace(/\s/g, " ")).toBe("R$ 1.234,50");
  });
});
