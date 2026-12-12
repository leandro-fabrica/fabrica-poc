import type { Assinatura } from "./assinaturas";

export type EntradaBruta = { nome: string; valor: string; dia: string };
export type Resultado =
  | { ok: true; assinatura: Omit<Assinatura, "id"> }
  | { ok: false; erros: { nome?: string; valor?: string; dia?: string } };

const NOME_MAX = 60;

export function validarEntrada(entrada: EntradaBruta): Resultado {
  const erros: { nome?: string; valor?: string; dia?: string } = {};
  const nome = entrada.nome.trim();
  if (nome.length === 0) erros.nome = "Informe o nome.";
  else if (nome.length > NOME_MAX) erros.nome = `Nome deve ter até ${NOME_MAX} caracteres.`;

  const textoValor = entrada.valor.trim().replace(",", ".");
  const valor = /^\d+(\.\d{1,2})?$/.test(textoValor) ? Number(textoValor) : NaN;
  if (!Number.isFinite(valor)) erros.valor = "Valor inválido (ex.: 29,90).";
  else if (valor <= 0) erros.valor = "Valor deve ser maior que zero.";

  const textoDia = entrada.dia.trim();
  const dia = /^\d{1,2}$/.test(textoDia) ? Number(textoDia) : NaN;
  if (!Number.isInteger(dia) || dia < 1 || dia > 31) erros.dia = "Dia deve ser de 1 a 31.";

  if (erros.nome || erros.valor || erros.dia) return { ok: false, erros };
  return { ok: true, assinatura: { nome, valorMensal: valor, vencimentoDia: dia } };
}

export function formatarBRL(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
