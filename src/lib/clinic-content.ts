export const ANO_FUNDACAO = 1983;

export type Cuidado = { id: string; titulo: string; linha: string; texto: string };

export const CUIDADOS: Cuidado[] = [
  { id: "dentistica", titulo: "Dentística", linha: "Estética e saúde do sorriso", texto: "Clareamento dental com dessensibilização, para clarear sem sensibilidade, restaurações estéticas e o conjunto de tratamentos que harmonizam o sorriso: forma, cor e função." },
  { id: "periodontia", titulo: "Periodontia", linha: "Saúde e estética da gengiva", texto: "Cirurgia plástica gengival para harmonizar o contorno do sorriso e tratamento de perdas ósseas, cuidando da gengiva e do osso que sustentam os dentes." },
  { id: "ortodontia", titulo: "Ortodontia", linha: "Alinhamento dos dentes e da mordida", texto: "Corrige dentes tortos e o encaixe da mordida, o que ajuda na mastigação e na limpeza." },
  { id: "implantodontia", titulo: "Implantodontia", linha: "Reposição de dentes perdidos", texto: "O implante substitui a raiz do dente perdido e recebe uma coroa por cima. Indicado após avaliação com exames." },
];

export const OUTROS_CUIDADOS: Cuidado[] = [
  { id: "estilo-de-vida", titulo: "Odontologia do estilo de vida", linha: "Saúde bucal ligada à rotina", texto: "Olha para a boca junto com os hábitos do dia a dia, como alimentação, sono e estresse, para prevenir problemas e manter os resultados." },
  { id: "laudos", titulo: "Laudos odontológicos", linha: "Documentos técnicos", texto: "Laudos e pareceres sobre a saúde bucal do paciente, para fins clínicos, trabalhistas, de seguro ou judiciais." },
  { id: "canabidiol", titulo: "Canabidiol na odontologia", linha: "Prescrição com acompanhamento", texto: "Avaliação e prescrição de canabidiol quando houver indicação clínica, com acompanhamento do dentista e conforme as normas da Anvisa." },
];