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

function ultimoDiaDoMesUTC(ano: number, mes: number): number {
  return new Date(Date.UTC(ano, mes + 1, 0)).getUTCDate();
}

export function vencendoEm(lista: Assinatura[], hoje: Date, dias: number): Assinatura[] {
  if (!(hoje instanceof Date) || Number.isNaN(hoje.getTime())) {
    throw new Error("Data inválida para 'hoje'");
  }
  if (!Number.isInteger(dias) || dias < 0) {
    throw new Error("O parâmetro 'dias' deve ser um inteiro maior ou igual a zero");
  }

  const anoBase = hoje.getUTCFullYear();
  const mesBase = hoje.getUTCMonth();
  const diaBase = hoje.getUTCDate();

  const datasJanela: Array<{ ano: number; mes: number; dia: number }> = [];
  for (let offset = 0; offset <= dias; offset += 1) {
    const data = new Date(Date.UTC(anoBase, mesBase, diaBase + offset));
    datasJanela.push({
      ano: data.getUTCFullYear(),
      mes: data.getUTCMonth(),
      dia: data.getUTCDate(),
    });
  }

  return lista.filter((assinatura) => {
    const { vencimentoDia } = assinatura;
    if (!Number.isInteger(vencimentoDia) || vencimentoDia < 1 || vencimentoDia > 31) {
      throw new Error(`Dia de vencimento inválido: ${vencimentoDia}`);
    }

    return datasJanela.some(({ ano, mes, dia }) => {
      const diaEfetivo = Math.min(vencimentoDia, ultimoDiaDoMesUTC(ano, mes));
      return diaEfetivo === dia;
    });
  });
}
