// Fonte de verdade das 5 etapas da Jornada AF.
// Textos EXATOS conforme o briefing da AF Consultoria & Projetos.

export type StageId = 1 | 2 | 3 | 4 | 5

export interface Stage {
  id: StageId
  key: string
  title: string // Nome exibido
  short: string // rotulo curto do stepper
  message: string // mensagem de celebracao
  cta: string // texto do botao da etapa atual
  socialCta: boolean // convite para seguir redes sociais
  points: number // pontos ganhos ao concluir
  confettiIntensity: number // 0..1 crescente
}

export const STAGES: Stage[] = [
  {
    id: 1,
    key: "contrato",
    title: "Fase de Recepção",
    short: "Contrato",
    message:
      "Parabéns! Seu projeto foi recebido pela AF. Bem-vindo(a) a essa jornada — vamos juntos até o crédito aprovado.",
    cta: "Acessar minha conquista",
    socialCta: true,
    points: 100,
    confettiIntensity: 0.4,
  },
  {
    id: 2,
    key: "protocolo",
    title: "Projeto Enviado ao Banco",
    short: "Protocolo",
    message:
      "Seu projeto já está nas mãos do Banco da Amazônia. Isso é reforço positivo: você está mais perto do crédito.",
    cta: "Acessar minha conquista",
    socialCta: true,
    points: 200,
    confettiIntensity: 0.55,
  },
  {
    id: 3,
    key: "aprovacao",
    title: "Projeto Aprovado",
    short: "Aprovação",
    message:
      "É hora de comemorar: seu projeto foi aprovado! Vamos orientar você sobre a implementação e o próximo marco.",
    cta: "Acessar minha conquista",
    socialCta: false,
    points: 300,
    confettiIntensity: 0.7,
  },
  {
    id: 4,
    key: "conclusao",
    title: "Projeto Contratado",
    short: "Conclusão",
    message:
      "Conquista confirmada! Contrato assinado. Seguimos juntos rumo à implementação e ao próximo marco.",
    cta: "Acessar minha conquista",
    socialCta: false,
    points: 400,
    confettiIntensity: 0.85,
  },
  {
    id: 5,
    key: "encerramento",
    title: "Projeto Concluído",
    short: "Encerramento",
    message:
      "Parabéns! Projeto concluído com sucesso. Você confiou na AF e chegou até aqui — obrigado por essa parceria. Compartilhe essa conquista com a gente!",
    cta: "Acessar minha conquista",
    socialCta: false,
    points: 500,
    confettiIntensity: 1,
  },
]

export const AF_COLORS = {
  amber: "#F2A900",
  navy: "#0F2A4A",
  red: "#ED1C1C",
  petrol: "#163A5F",
  cream: "#FFF8ED",
  success: "#16A34A",
}

// Estado mockado do cliente (simula o token da URL /jornada/:token)
export interface ClientState {
  cliente: string
  projeto: string
  etapaAtual: StageId
  etapasConcluidas: StageId[]
  dataUltimaEtapa: string
}

export const MOCK_CLIENT: ClientState = {
  cliente: "João Willis",
  projeto: "Expansão Agroindustrial — Fazenda Boa Vista",
  etapaAtual: 3,
  etapasConcluidas: [1, 2],
  dataUltimaEtapa: "20 de julho de 2025",
}

export const TOTAL_POINTS = STAGES.reduce((s, st) => s + st.points, 0)
