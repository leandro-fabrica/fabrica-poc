export type Assinatura = {
  id: string;
  nome: string;
  valorMensal: number;
  vencimentoDia: number;
};

export function totalMensal(lista: Assinatura[]): number {
  void lista;
  throw new Error("não implementado");
}

export function vencendoEm(lista: Assinatura[], hoje: Date, dias: number): Assinatura[] {
  void lista;
  void hoje;
  void dias;
  throw new Error("não implementado");
}
