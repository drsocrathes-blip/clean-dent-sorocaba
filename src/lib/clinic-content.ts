export const ANO_FUNDACAO = 1983;

export type Cuidado = { id: string; titulo: string; linha: string; texto: string };

export const CUIDADOS: Cuidado[] = [
  { id: "dentistica", titulo: "Dentística", linha: "Clareamento, facetas e restaurações", texto: "Do clareamento às facetas e aos laminados cerâmicos, planejamos o tratamento de acordo com o que você deseja melhorar no seu sorriso. Também restauramos dentes com cáries, fraturas ou desgastes, cuidando da forma e da função." },
  { id: "periodontia", titulo: "Periodontia", linha: "Saúde e estética da gengiva", texto: "Cuidamos da gengiva e do osso que sustenta os dentes. A periodontia inclui o tratamento de sangramentos e inflamações e, quando indicado, cirurgias plásticas gengivais para tratar retrações ou remodelar o contorno da gengiva." },
  { id: "ortodontia", titulo: "Ortodontia", linha: "Aparelhos e alinhadores para dentes e mordida", texto: "Avaliamos a posição dos dentes e como eles se encaixam ao morder. A partir disso, conversamos sobre as opções de tratamento, como aparelhos ortodônticos e alinhadores transparentes, considerando seu caso e sua rotina." },
  { id: "implantodontia", titulo: "Implantodontia", linha: "Implantes e próteses para repor dentes", texto: "Planejamos a reposição de um ou mais dentes com implantes e próteses, considerando a saúde da gengiva, as condições do osso e o que você precisa para voltar a mastigar e sorrir com confiança." },
  { id: "laser", titulo: "Laser na odontologia", linha: "Laserterapia e cirurgias a laser", texto: "Nossa equipe é qualificada para usar a fotobiomodulação no cuidado de feridas e lesões da boca, como aftas, e para auxiliar na recuperação dos tecidos. Também realizamos cirurgias com laser de diodo na gengiva e em outros tecidos moles da boca, conforme a indicação de cada caso." },
];

export const OUTROS_CUIDADOS: Cuidado[] = [
  { id: "estilo-de-vida", titulo: "Odontologia do estilo de vida", linha: "O que acontece na sua rotina também importa na consulta", texto: "Sono, alimentação, estresse e medicamentos fazem parte da nossa conversa. Entender sua rotina ajuda a investigar queixas como boca seca, apertamento e sensibilidade e a planejar cuidados que façam sentido no seu dia a dia." },
  { id: "laudos", titulo: "Laudos odontológicos", linha: "Laudos e pareceres para diferentes finalidades", texto: "Elaboramos documentos que registram os achados da avaliação odontológica e os esclarecem em linguagem acessível. Podem ser usados para fins clínicos, trabalhistas, de seguro ou judiciais, conforme a finalidade do pedido." },
  { id: "canabidiol", titulo: "Canabidiol na odontologia", linha: "Avaliação e acompanhamento individualizado", texto: "Avaliamos seu histórico de saúde, os medicamentos que você usa e os objetivos do cuidado. Quando há indicação clínica, orientamos a prescrição de canabidiol e acompanhamos sua resposta ao tratamento, conforme as normas aplicáveis." },
];
