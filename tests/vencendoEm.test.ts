import { describe, it, expect } from "vitest";
import { vencendoEm, type Assinatura } from "../src/assinaturas";

const criarAssinatura = (id: string, vencimentoDia: number): Assinatura => ({
  id,
  nome: `Assinatura ${id}`,
  valorMensal: 50,
  vencimentoDia,
});

describe("vencendoEm", () => {
  it("com hoje=2026-12-11 e dias=5 inclui vencimentoDia 14 e exclui 20", () => {
    const hoje = new Date("2026-12-11T00:00:00Z");
    const a14 = criarAssinatura("a14", 14);
    const a20 = criarAssinatura("a20", 20);

    const resultado = vencendoEm([a14, a20], hoje, 5);

    expect(resultado).toEqual([a14]);
  });

  it("com hoje=2026-12-29 e dias=5 inclui vencimentoDia 2 na virada de mês e ano", () => {
    const hoje = new Date("2026-12-29T00:00:00Z");
    const a2 = criarAssinatura("a2", 2);
    const a5 = criarAssinatura("a5", 5);

    const resultado = vencendoEm([a2, a5], hoje, 5);

    expect(resultado).toEqual([a2]);
  });

  it("inclui os limites exatos da janela (hoje e hoje + dias)", () => {
    const hoje = new Date("2026-12-11T00:00:00Z");
    const a10 = criarAssinatura("a10", 10);
    const a11 = criarAssinatura("a11", 11);
    const a16 = criarAssinatura("a16", 16);
    const a17 = criarAssinatura("a17", 17);

    const resultado = vencendoEm([a10, a11, a16, a17], hoje, 5);

    expect(resultado).toEqual([a11, a16]);
  });

  it("com dias=0 inclui apenas vencimentos do próprio dia", () => {
    const hoje = new Date("2026-12-11T00:00:00Z");
    const a11 = criarAssinatura("a11", 11);
    const a12 = criarAssinatura("a12", 12);

    expect(vencendoEm([a11, a12], hoje, 0)).toEqual([a11]);
  });

  it("ajusta vencimentoDia 31 para o último dia de fevereiro em mês mais curto", () => {
    const hoje = new Date("2026-02-27T00:00:00Z");
    const a31 = criarAssinatura("a31", 31);

    expect(vencendoEm([a31], hoje, 2)).toEqual([a31]);
  });

  it("retorna lista vazia quando a entrada é vazia e não muta a lista original", () => {
    const hoje = new Date("2026-12-11T00:00:00Z");
    const lista: Assinatura[] = [criarAssinatura("a14", 14), criarAssinatura("a20", 20)];
    const copia = [...lista];

    expect(vencendoEm([], hoje, 5)).toEqual([]);
    vencendoEm(lista, hoje, 5);
    expect(lista).toEqual(copia);
  });

  it("lança erro para data 'hoje' inválida", () => {
    expect(() => vencendoEm([], new Date("data-invalida"), 5)).toThrow();
  });

  it("lança erro para 'dias' negativo ou não inteiro", () => {
    const hoje = new Date("2026-12-11T00:00:00Z");
    expect(() => vencendoEm([], hoje, -1)).toThrow();
    expect(() => vencendoEm([], hoje, 1.5)).toThrow();
    expect(() => vencendoEm([], hoje, Number.NaN)).toThrow();
  });

  it("lança erro para 'vencimentoDia' fora de 1..31 ou não inteiro", () => {
    const hoje = new Date("2026-12-11T00:00:00Z");
    expect(() => vencendoEm([criarAssinatura("x0", 0)], hoje, 5)).toThrow();
    expect(() => vencendoEm([criarAssinatura("x32", 32)], hoje, 5)).toThrow();
    expect(() => vencendoEm([criarAssinatura("x15", 1.5)], hoje, 5)).toThrow();
  });
});
