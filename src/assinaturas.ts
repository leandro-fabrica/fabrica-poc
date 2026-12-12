export type Assinatura = {
  id: string;
  nome: string;
  valorMensal: number;
  vencimentoDia: number;
};

export function totalMensal(lista: Assinatura[]): number {
  if (lista.some((assinatura) => assinatura.valorMensal < 0)) {
    throw new Error("valorMensal inválido");
  }

  const total = lista.reduce((soma, assinatura) => soma + assinatura.valorMensal, 0);
  return Math.round((total + Number.EPSILON) * 100) / 100;
}

export function vencendoEm(lista: Assinatura[], hoje: Date, dias: number): Assinatura[] {
  void lista;
  void hoje;
  void dias;
  throw new Error("não implementado");
}
