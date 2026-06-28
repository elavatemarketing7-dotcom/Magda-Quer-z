export interface ExpertInfo {
  name: string;
  profession: string;
  address: string;
  whatsappUrl: string;
  whatsappNumber: string; // for direct API uses if needed
  instagramUrl: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

export const EXPERT: ExpertInfo = {
  name: "Magda Queróz",
  profession: "Harmonização Facial",
  address: "Av. Pres. Tancredo de Almeida Neves, 1397 W - Parque das Mansões, Tangará da Serra - MT, 78300-000",
  whatsappUrl: "https://api.whatsapp.com/send?phone=5565999353570",
  whatsappNumber: "5565999353570",
  instagramUrl: "https://www.instagram.com/dramagdaqueroz/reels/",
};

// Video URL (Imgur or direct format)
export const VIDEO_URL = "https://i.imgur.com/oXqvnb9.mp4"; // Direct video from imgur if mp4 works, otherwise fallback included in player
export const VIDEO_FALLBACK_URL = "https://imgur.com/oXqvnb9";

// Image assets (as requested)
export const IMAGES = {
  expertPrincipal: "https://i.imgur.com/ojRMBgi.png",
  expertSecondary: "https://i.imgur.com/B5aaChK.png",
};

// Provas Sociais - Antes e Depois (Gallery Grid)
// Add/remove items directly to update the gallery
export const BEFORE_AFTER_GALLERY = [
  "https://i.imgur.com/5sxCYVA.png",
  "https://i.imgur.com/O4gLiN5.png",
  "https://i.imgur.com/D6s79WH.png",
  "https://i.imgur.com/T77St2z.png",
];

// Feedback/Conversations Area ("de 💚")
export const HEARTS_GALLERY = [
  "https://i.imgur.com/3qqVLOK.png",
  "https://i.imgur.com/nkeaztU.png",
  "https://i.imgur.com/DlQZgNk.png",
  "https://i.imgur.com/Q8FrC5S.png",
  "https://i.imgur.com/XAyk9sA.png",
];

// Patient Comment Screenshots Area
export const PATIENT_COMMENTS = [
  "https://i.imgur.com/8KIDL7q.png",
  "https://i.imgur.com/Kee7gMI.png",
  "https://i.imgur.com/543GmZl.png",
  "https://i.imgur.com/cTZkKjc.png",
];

// Quiz Questions
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual é o seu principal objetivo com a Harmonização Facial?",
    options: [
      "Rejuvenescer e suavizar linhas de expressão",
      "Devolver o volume perdido (olheiras, lábios, maçãs do rosto)",
      "Definir contornos faciais (mandíbula, mento, queixo)",
      "Preenchimento Labial ultra-natural e desenhado",
      "Melhorar a harmonia geral e simetria do rosto"
    ]
  },
  {
    id: 2,
    question: "Você já realizou algum procedimento injetável antes?",
    options: [
      "Sim, e adorei os resultados",
      "Sim, mas o resultado não ficou natural como eu desejava",
      "Não, seria minha primeira vez (tenho medo de ficar artificial)"
    ]
  },
  {
    id: 3,
    question: "O que é mais inegociável para você em um procedimento estético?",
    options: [
      "Naturalidade absoluta (ninguém perceber que fiz, apenas notar minha fisionomia mais jovem e descansada)",
      "Uso de técnicas e produtos de alta qualidade, comprovadamente seguros",
      "Uma avaliação facial extremamente atenta, respeitando as proporções únicas do meu rosto"
    ]
  },
  {
    id: 4,
    question: "Em qual faixa etária você se encontra atualmente?",
    options: [
      "Menos de 30 anos",
      "Entre 30 e 45 anos",
      "Entre 46 e 60 anos",
      "Acima de 60 anos"
    ]
  }
];

// Why Trust Me / Diferenciais Cards
export interface DifferentiatorCard {
  title: string;
  description: string;
}

export const DIFFERENTIATORS: DifferentiatorCard[] = [
  {
    title: "Naturalidade Absoluta",
    description: "Esqueça o visual padronizado de clínica. Minha assinatura é realçar seus traços originais para que você pareça descansada, radiante e rejuvenescida, sem que percebam que houve intervenção."
  },
  {
    title: "Avaliação 100% Individualizada",
    description: "Cada milímetro do seu rosto é estudado em detalhe. Não aplico fórmulas prontas; planejo as proporções ideais para a sua estrutura óssea e muscular única."
  },
  {
    title: "Procedimentos Realizados por Mim",
    description: "Você será atendida do início ao fim exclusivamente por mim. Garanto acompanhamento próximo, carinho e total atenção em todas as fases do seu tratamento."
  },
  {
    title: "Clareza, Ética e Honestidade",
    description: "Só recomendo o que você realmente precisa. Se um procedimento não for indicado para o seu perfil, serei a primeira a orientar sobre o melhor caminho, priorizando sua saúde."
  },
  {
    title: "Materiais de Linha Premium",
    description: "Utilizo apenas as marcas mais renomadas do mundo (ácidos hialurónicos, bioestimuladores e toxinas), garantindo altíssima segurança, biossegurança e durabilidade."
  },
  {
    title: "Suporte e Pós-Procedimento",
    description: "Após a aplicação, nosso contato permanece aberto. Você recebe orientações precisas de cuidados e conta com suporte direto e acolhedor para qualquer dúvida."
  }
];

// Steps for the first consultation
export interface ConsultationStep {
  step: string;
  title: string;
  description: string;
}

export const CONSULTATION_STEPS: ConsultationStep[] = [
  {
    step: "01",
    title: "Contato Inicial via WhatsApp",
    description: "Clique em qualquer botão desta página para iniciar uma conversa comigo. É rápido, prático e totalmente livre de compromisso."
  },
  {
    step: "02",
    title: "Agendamento da Consulta",
    description: "Escolheremos o melhor dia e horário na nossa agenda para receber você com exclusividade, reservando tempo de qualidade dedicado."
  },
  {
    step: "03",
    title: "Avaliação Facial Detalhada",
    description: "Em consultório, realizamos um estudo minucioso da sua pele e proporções. Você entenderá cada detalhe e terá um plano desenhado sob medida."
  }
];
