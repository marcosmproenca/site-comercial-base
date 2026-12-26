// Configuração central do site.
// Para adaptar o modelo a um novo cliente, substitua os valores abaixo
// e ajuste as variáveis de cor em styles.css (:root).
//
// Observação: os dados de "Oficina Norte" são fictícios e servem apenas
// como exemplo de preenchimento.

window.SITE_CONFIG = {
  // Identidade básica
  businessName: "Oficina Norte",
  tagline: "Manutenção elétrica e pequenos reparos prediais.",
  description:
    "Atendimento técnico para residências, lojas e pequenos escritórios. Orçamento direto pelo formulário ou pelo WhatsApp.",

  // Localização e horário
  city: "Porto Alegre, RS",
  serviceArea: "Zona Norte, Centro Histórico e bairros próximos",
  hours: "Segunda a sexta, das 8h às 18h",

  // Contato direto
  // whatsappNumber: apenas números, com DDI e DDD (ex.: 55 + 51 + número).
  whatsappNumber: "5551900000000",
  whatsappDisplay: "(51) 90000-0000",
  whatsappMessage: "Olá, gostaria de solicitar um orçamento.",
  email: "contato@oficinanorte.exemplo",

  // Integração do formulário (POST JSON).
  // Deixe vazio ("") para manter o modo demonstração sem envio externo.
  // Exemplos:
  //   n8n:       "https://seu-n8n.exemplo/webhook/contato"
  //   Make:      "https://hook.us1.make.com/seu-codigo"
  //   Formspree: "https://formspree.io/f/seu-id"
  //   API:       "https://api.seusite.exemplo/contato"
  webhookUrl: "",
  requestTimeoutMs: 10000,

  // Seção Sobre
  about: {
    title: "Sobre o atendimento",
    paragraphs: [
      "A Oficina Norte atua com manutenção elétrica básica e reparos internos de pequeno porte, com agendamento por período e escopo combinado antes do início do trabalho.",
      "O foco está em manutenções cotidianas que pedem cuidado técnico, comunicação direta e organização no local, sem intermediários entre quem solicita o serviço e quem executa."
    ]
  },

  // Lista de serviços (recomenda-se manter entre 3 e 4 itens)
  services: [
    {
      title: "Revisão elétrica",
      description:
        "Diagnóstico de disjuntores, tomadas, fiação aparente e quedas de energia em imóveis residenciais e comerciais.",
      meta: "Visita técnica sob agendamento"
    },
    {
      title: "Instalação de luminárias",
      description:
        "Troca e fixação de pendentes, trilhos, refletores externos e sensores de presença.",
      meta: "Residências e lojas"
    },
    {
      title: "Reparos prediais",
      description:
        "Fixação de prateleiras, ajuste de portas, troca de fechaduras simples e pequenos acabamentos internos.",
      meta: "Por hora ou escopo fechado"
    },
    {
      title: "Manutenção preventiva",
      description:
        "Vistoria periódica para escritórios, consultórios e comércios que precisam reduzir paradas imprevistas.",
      meta: "Avulso ou recorrente"
    }
  ],

  // Perguntas frequentes (renderizadas com <details> nativo)
  faq: [
    {
      question: "Como funciona o orçamento?",
      answer:
        "Você envia uma descrição breve pelo formulário ou WhatsApp, se possível com fotos do local. Quando o serviço permite avaliação remota, o valor estimado vai direto; em casos mais complexos, agendamos uma visita técnica."
    },
    {
      question: "Quais regiões são atendidas?",
      answer:
        "Atendemos principalmente a Zona Norte, o Centro Histórico e bairros vizinhos em Porto Alegre. Para outras cidades ou regiões, consulte disponibilidade antes do agendamento."
    },
    {
      question: "Atendem fora do horário comercial?",
      answer:
        "O atendimento padrão ocorre de segunda a sexta, das 8h às 18h. Horários alternativos para comércios podem ser avaliados mediante agendamento prévio."
    },
    {
      question: "Quais formas de pagamento são aceitas?",
      answer:
        "Pix, transferência bancária e dinheiro ao final do serviço. Para empresas, há emissão de nota fiscal e combinação de prazo conforme o contrato."
    }
  ],

  // Nota discreta exibida no rodapé
  footerNote: "Dados fictícios usados para demonstração do modelo."
};
