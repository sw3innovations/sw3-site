// Todo o texto do site, em PT e EN. As seções só leem daqui.
export var WHATSAPP_NUMERO = "5583988117940";
export var WHATSAPP_EXIBICAO = "+55 83 98811-7940";
export var EMAIL_CONTATO = "admin@sw3.tec.br";
export var NAVVIER_URL = "https://navvier.com";

export function whatsappUrl(texto) {
  return "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(texto);
}

export function emailUrl(assunto, texto) {
  return "mailto:" + EMAIL_CONTATO + "?subject=" + encodeURIComponent(assunto) + "&body=" + encodeURIComponent(texto);
}

// Dados da empresa: iguais nos dois idiomas e nas páginas de políticas.
export var EMPRESA = {
  razao: "SW3 Innovations Brasil LTDA",
  cnpj: "64.948.554/0001-06",
  rua: "Rua Abel Costa, 436, Universitário",
  cidade: "Campina Grande/PB, CEP 58429-050",
};

// Tecnologias de cada caso, na ordem dos casos.
var STACKS = [
  ["React", "Node.js", "n8n", "PostgreSQL", "WhatsApp API"],
  ["Java", "Spring Boot"],
  ["Pix", "WhatsApp API"],
  ["Java", "Spring Boot", "Next.js"],
  ["NestJS", "Next.js", "React", "PostgreSQL"],
  ["Python", "FastAPI", "LangGraph", "Next.js"],
];

export var content = {
  pt: {
    // Título e descrição se repetem em index.html e scripts/postbuild.js (o build falha se divergirem).
    meta: {
      title: "SW3 Innovations — Produtos e sistemas com IA",
      description: "A SW3 Innovations faz o Navvier, um CRM de vendas no WhatsApp com IA, e constrói sistemas sob medida para empresas, do esboço à operação.",
    },
    nav: [
      { l: "Navvier", h: "#navvier" },
      { l: "Sob medida", h: "#sob-medida" },
      { l: "Casos", h: "#casos" },
      { l: "Como trabalhamos", h: "#como-trabalhamos" },
      { l: "Empresa", h: "#empresa" },
    ],
    ui: { inicio: "SW3 Innovations, início", menu: "Principal", abrirMenu: "Abrir menu", tema: "Trocar entre modo claro e escuro", falar: "Fale com a SW3" },
    langSwitch: { label: "EN", aria: "English version", href: "/en" },
    whatsappText: "Oi, vim do site da SW3.",
    hero: {
      eyebrow: "SW3 Innovations — software e IA — Campina Grande, PB",
      title: ["Produtos e sistemas com IA que ", "funcionam", " de verdade."],
      subtitle: ["Fazemos o ", "Navvier", ", um CRM de vendas no WhatsApp com IA, e construímos o sistema que a sua empresa precisa, do esboço à operação."],
      cta: "Falar com a SW3",
      secondary: "Conhecer o Navvier",
      ticker: ["Navvier", "Agentes de IA no WhatsApp", "Resgate de apps feitos com IA", "Plataformas sob medida", "Tech Provider oficial da Meta"],
      indexLabel: "O que a SW3 faz",
      index: [
        { h: "#navvier", k: "01 — Produto", t: "Navvier", d: "CRM de vendas no WhatsApp com IA" },
        { h: "#sob-medida", k: "02 — Sob medida", t: "O sistema da sua empresa", d: "Agentes de IA, resgate de apps e plataformas" },
        { h: "#como-trabalhamos", k: "03 — Depois", t: "Suporte e evolução", d: "O sistema continua cuidado depois da entrega" },
      ],
    },
    // O texto do Navvier acompanha a página public/produtos/: as duas não podem dizer coisas diferentes.
    navvier: {
      badge: "01 / Produto próprio da SW3",
      title: ["Você conta como vende.", "A IA monta seu CRM."],
      lead: "O CRM de vendas e atendimento no WhatsApp oficial, com inteligência artificial. Um copiloto monta e opera o sistema a pedido da empresa: ele propõe, você aprova.",
      feats: ["Caixa de entrada da equipe", "Funil de vendas", "Robôs de atendimento", "Campanhas", "Copiloto com aprovação", "WhatsApp oficial"],
      products: "Todos os produtos",
      note: "A SW3 é Tech Provider oficial da Meta e conecta o Navvier à API oficial do WhatsApp Business.",
      mock: {
        bar: "Navvier · Copiloto",
        ask: "Cria um robô de boas-vindas que mostra um menu e confere o horário de atendimento",
        name: "Robô “Boas-vindas”",
        draft: "Rascunho",
        diff: ["Mensagem de boas-vindas com menu", "Confere o horário de atendimento", "Passa a conversa para a fila certa"],
        foot: "3 mudanças · nada vai ao ar sem você",
        no: "Recusar",
        yes: "Aprovar",
      },
    },
    services: {
      badge: "02 / Sob medida",
      title: "O sistema da sua empresa, do esboço à operação.",
      subtitle: "Escopo, prazo e preço definidos por escrito antes de começar. Quando faz sentido, um esboço da solução antes do contrato.",
      items: [
        {
          title: "Agentes de IA no WhatsApp",
          desc: "Atendimento que responde pela base de conhecimento da sua empresa, passa para um humano com o histórico da conversa e registra o contato no seu CRM.",
          points: ["WhatsApp Business oficial", "Passagem para humano com contexto", "Integração com o seu CRM", "White label para parceiros"],
        },
        {
          title: "Resgate de apps feitos com IA",
          desc: "Seu app nasceu no Lovable, Bolt, Cursor ou Replit e agora precisa aguentar clientes de verdade. Revisamos, corrigimos e deixamos pronto para produção.",
          points: ["Revisão de segurança e dados", "Testes automatizados", "Publicação e monitoramento", "Código e documentação com você"],
        },
        {
          title: "Plataformas sob medida",
          desc: "Sistemas para operações específicas: orçamento e pedido, desenho técnico, conciliação financeira e processos com IA no meio do caminho.",
          points: ["Java, Python ou Node.js", "Web em React e PostgreSQL", "IA com regra de reserva", "Avisos pelo WhatsApp"],
        },
      ],
    },
    // Sem nome de cliente. Só entra aqui o que o sistema já faz de verdade.
    cases: {
      badge: "03 / Casos",
      title: "Projetos que a SW3 entregou.",
      subtitle: "Sistemas construídos pela SW3. Os nomes dos clientes ficam de fora.",
      items: [
        {
          sector: "Indústria",
          title: "Indústria de vidro",
          tagline: "De planilha a sistema completo",
          desc: "As vendas rodavam em planilhas e WhatsApp manual, e pedidos se perdiam. Agora há um sistema web com pedidos automáticos, painel de vendas em tempo real e avisos por WhatsApp.",
          art: ["PEDIDOS", "128", "EM ABERTO", "23", "FUNIL", "ao vivo"],
        },
        {
          sector: "Indústria · B2B",
          title: "Orçamento de vidro temperado",
          tagline: "Desenho técnico e análise de foto com IA",
          desc: "Sistema com painel de CRM e uma API de desenho técnico com IA: um consultor por chat e a análise da foto do local da instalação.",
          art: ["1200 MM", "800", "FOTO", "IA"],
        },
        {
          sector: "SaaS",
          title: "Pedidos entre vidraçarias e fábricas",
          tagline: "Plataforma de orçamento e pedido",
          desc: "Vidraçarias pedem às fábricas pela plataforma, em produção com pagamentos reais via Pix e avisos automáticos do status do pedido no WhatsApp.",
          art: ["Pedido recebido", "Pix confirmado", "Em produção", "Saiu para entrega", "WHATSAPP", "Seu pedido está", "em produção.", "PIX  ✓"],
        },
        {
          sector: "Saúde",
          title: "Plataforma de cuidado emocional",
          tagline: "Conteúdo e acolhimento num lugar só",
          desc: "Portal com vídeos, artigos e podcast, no ar em versão beta. O agendamento de consultas com profissionais abre em breve.",
          art: ["AGENDA", "15H", "VÍDEO", "ARTIGO"],
        },
        {
          sector: "Varejo",
          title: "Loja de automação residencial",
          tagline: "E-commerce pensado para o celular",
          desc: "Loja virtual que funciona como app no celular, painel de administração para o distribuidor e um assistente com IA que ajuda o cliente a escolher o produto.",
          art: ["COMPRAR", "ASSISTENTE · IA", "Qual sensor uso na sala?", "PAINEL"],
        },
        {
          sector: "Pesquisa · Gestão",
          title: "Auditoria de projetos com IA",
          tagline: "O escritório de projetos pergunta, o sistema responde",
          desc: "Painel para o escritório de projetos de um instituto de pesquisa, com um assistente que responde perguntas sobre a carteira em português, direto dos dados dos projetos.",
          art: ["PERGUNTA", "Quais projetos estão com prazo em risco?", "PROJETO", "STATUS", "PRAZO"],
        },
      ],
    },
    how: {
      badge: "04 / Como trabalhamos",
      title: "Sem surpresa no meio do caminho.",
      subtitle: "Do primeiro “oi” ao sistema no ar, com escopo, prazo e preço combinados por escrito.",
      steps: [
        { title: "Conversa", desc: "Você conta o problema pelo WhatsApp ou por e-mail." },
        { title: "Esboço", desc: "Mostramos um esboço da solução antes do contrato." },
        { title: "Proposta", desc: "Escopo, prazo e preço por escrito." },
        { title: "Entrega", desc: "Sistema no ar, com testes, código e documentação." },
        { title: "Depois", desc: "Correções e planos de suporte ou evolução." },
      ],
      afterBadge: "Depois da entrega",
      afterTitle: "O sistema continua cuidado.",
      price: "Sob consulta",
      plans: [
        { name: "Suporte e manutenção", desc: "Correções, segurança e melhorias, com prazo de resposta combinado." },
        { name: "Serviço gerenciado", desc: "Hospedagem, backups e a operação do sistema por nossa conta." },
        { name: "Horas mensais", desc: "10, 20 ou 40 horas por mês para novas funções e integrações." },
      ],
    },
    company: {
      badge: "05 / A empresa",
      title: "Quem é a SW3.",
      subtitle: "Dados da empresa e políticas públicas, para clientes, parceiros e instituições que avaliam a SW3.",
      lead: "Somos uma empresa brasileira de tecnologia, em Campina Grande, na Paraíba. Fazemos e operamos nossos produtos, como o Navvier, e construímos sistemas para outras empresas.",
      policy: "Política",
      // Páginas estáticas em public/ (scripts/gerar-politicas.py), fora do app React.
      policies: [
        { h: "/politicas/privacidade/", t: "Privacidade", d: "Como tratamos os dados pessoais." },
        { h: "/politicas/pld-ft/", t: "PLD-FT", d: "Prevenção à lavagem de dinheiro e ao financiamento do terrorismo." },
        { h: "/politicas/prevencao-a-fraude/", t: "Prevenção à fraude", d: "Como prevenimos e tratamos fraudes." },
        { h: "/politicas/kyc/", t: "KYC", d: "Como identificamos as empresas clientes." },
      ],
      allPolicies: "Todas as políticas",
      products: "Produtos",
      card: "Ficha da empresa",
      cardSub: "Empresa brasileira de tecnologia",
      address: "Endereço",
      email: "E-mail",
      meta: "Tech Provider oficial",
    },
    contact: {
      badge: "06 / Contato",
      title: "Fale com a SW3.",
      subtitle: "Conte o que você precisa resolver. Respondemos com as perguntas certas e, quando faz sentido, com um esboço da solução.",
      label: "Sua mensagem",
      placeholder: "Ex.: temos uma loja e o atendimento no WhatsApp está se perdendo. Queremos organizar as vendas até março.",
      hint: "Você escolhe por onde enviar.",
      whatsapp: "Enviar pelo WhatsApp",
      email: "Enviar por e-mail",
      emailSubject: "Contato pelo site",
      tipsLabel: "Ajuda contar",
      tips: [
        { t: "O problema", d: "Em poucas palavras, o que trava hoje." },
        { t: "Como funciona hoje", d: "Planilha, sistema antigo ou um app feito com IA." },
        { t: "O prazo", d: "Se existe uma data que importa." },
      ],
    },
    footer: {
      tagline: "Produtos e sistemas com IA que funcionam de verdade.",
      site: "Site",
      company: "Empresa",
      product: "Produto",
      links: [
        { l: "Produtos", h: "/produtos/" },
        { l: "Políticas", h: "/politicas/" },
        { l: "Privacidade", h: "/politicas/privacidade/" },
      ],
      country: "Brasil",
    },
  },

  en: {
    meta: {
      title: "SW3 Innovations — AI products and custom systems",
      description: "SW3 Innovations makes Navvier, a WhatsApp sales CRM with AI, and builds custom systems for companies, from first sketch to daily operation.",
    },
    nav: [
      { l: "Navvier", h: "#navvier" },
      { l: "Custom work", h: "#sob-medida" },
      { l: "Cases", h: "#casos" },
      { l: "How we work", h: "#como-trabalhamos" },
      { l: "Company", h: "#empresa" },
    ],
    ui: { inicio: "SW3 Innovations, home", menu: "Main", abrirMenu: "Open menu", tema: "Switch between light and dark mode", falar: "Talk to SW3" },
    langSwitch: { label: "PT", aria: "Versão em português", href: "/" },
    whatsappText: "Hi, I found SW3 through your website.",
    hero: {
      eyebrow: "SW3 Innovations — software and AI — Campina Grande, Brazil",
      title: ["AI products and systems that ", "actually", " work."],
      subtitle: ["We make ", "Navvier", ", a WhatsApp sales CRM with AI, and we build the system your company needs, from first sketch to daily operation."],
      cta: "Talk to SW3",
      secondary: "Meet Navvier",
      ticker: ["Navvier", "WhatsApp AI agents", "Rescue for AI-built apps", "Custom platforms", "Official Meta Tech Provider"],
      indexLabel: "What SW3 does",
      index: [
        { h: "#navvier", k: "01 — Product", t: "Navvier", d: "WhatsApp sales CRM with AI" },
        { h: "#sob-medida", k: "02 — Custom work", t: "Your company's system", d: "AI agents, app rescue and platforms" },
        { h: "#como-trabalhamos", k: "03 — After launch", t: "Support and improvements", d: "We keep looking after the system once it ships" },
      ],
    },
    navvier: {
      badge: "01 / SW3's own product",
      title: ["You say how you sell.", "AI builds your CRM."],
      lead: "The sales and support CRM on official WhatsApp, with artificial intelligence. A copilot sets up and runs the system at your request: it proposes, you approve.",
      feats: ["Shared team inbox", "Sales pipeline", "Service bots", "Campaigns", "Copilot with approval", "Official WhatsApp"],
      products: "All products",
      note: "SW3 is an official Meta Tech Provider and connects Navvier to the official WhatsApp Business API.",
      mock: {
        bar: "Navvier · Copilot",
        ask: "Create a welcome bot that shows a menu and checks our business hours",
        name: "“Welcome” bot",
        draft: "Draft",
        diff: ["Welcome message with a menu", "Checks business hours", "Sends the chat to the right queue"],
        foot: "3 changes · nothing goes live without you",
        no: "Decline",
        yes: "Approve",
      },
    },
    services: {
      badge: "02 / Custom work",
      title: "Your company's system, from sketch to operation.",
      subtitle: "Scope, timeline and price agreed in writing before we start. When it makes sense, a sketch of the solution before the contract.",
      items: [
        {
          title: "WhatsApp AI agents",
          desc: "An agent that answers from your company's knowledge base, hands off to a person with the full conversation and logs the contact in your CRM.",
          points: ["Official WhatsApp Business", "Human handoff with context", "Integration with your CRM", "White label for partners"],
        },
        {
          title: "Rescue for AI-built apps",
          desc: "Your app was built with Lovable, Bolt, Cursor or Replit and now has to handle real customers. We review it, fix it and make it production-ready.",
          points: ["Security and data review", "Automated tests", "Deployment and monitoring", "You keep the code and docs"],
        },
        {
          title: "Custom platforms",
          desc: "Systems for specific operations: quoting and ordering, technical drawing, financial reconciliation and workflows with AI along the way.",
          points: ["Java, Python or Node.js", "React and PostgreSQL", "AI with rule-based fallback", "WhatsApp notifications"],
        },
      ],
    },
    cases: {
      badge: "03 / Cases",
      title: "Projects SW3 has delivered.",
      subtitle: "Systems built by SW3. We leave client names out.",
      items: [
        {
          sector: "Manufacturing",
          title: "Glass manufacturer",
          tagline: "From spreadsheets to a full system",
          desc: "Sales ran on spreadsheets and manual WhatsApp messages, and orders got lost. Now there is a web system with automated orders, a real-time sales dashboard and WhatsApp notifications.",
          art: ["ORDERS", "128", "OPEN", "23", "PIPELINE", "live"],
        },
        {
          sector: "Manufacturing · B2B",
          title: "Tempered-glass quoting",
          tagline: "Technical drawing and photo analysis with AI",
          desc: "A system with a CRM back office and an AI technical-drawing API: a chat consultant and photo analysis of the installation site.",
          art: ["1200 MM", "800", "PHOTO", "AI"],
        },
        {
          sector: "SaaS",
          title: "Ordering between glass shops and factories",
          tagline: "Quoting and ordering platform",
          desc: "Glass shops order from factories on the platform, live with real Pix payments and automatic WhatsApp order-status updates.",
          art: ["Order received", "Pix confirmed", "In production", "Out for delivery", "WHATSAPP", "Your order is", "in production.", "PIX  ✓"],
        },
        {
          sector: "Health",
          title: "Emotional care platform",
          tagline: "Content and support in one place",
          desc: "A portal with videos, articles and a podcast, live in beta. Booking appointments with professionals is coming soon.",
          art: ["CALENDAR", "3PM", "VIDEO", "ARTICLE"],
        },
        {
          sector: "Retail",
          title: "Home automation store",
          tagline: "E-commerce designed for phones",
          desc: "An online store that works like an app on the phone, an admin panel for the distributor and an AI assistant that helps customers choose a product.",
          art: ["BUY NOW", "ASSISTANT · AI", "Which sensor do I need?", "ADMIN"],
        },
        {
          sector: "Research · Management",
          title: "AI project auditing",
          tagline: "The project office asks, the system answers",
          desc: "A dashboard for a research institute's project office, with an assistant that answers plain-language questions about the portfolio, straight from project data.",
          art: ["QUESTION", "Which projects are at risk of delay?", "PROJECT", "STATUS", "DUE"],
        },
      ],
    },
    how: {
      badge: "04 / How we work",
      title: "No surprises along the way.",
      subtitle: "From the first “hi” to the live system, with scope, timeline and price agreed in writing.",
      steps: [
        { title: "Talk", desc: "You tell us the problem on WhatsApp or by email." },
        { title: "Sketch", desc: "We show you a sketch of the solution before the contract." },
        { title: "Proposal", desc: "Scope, timeline and price in writing." },
        { title: "Delivery", desc: "A live system, with tests, code and documentation." },
        { title: "After", desc: "Fixes and support or improvement plans." },
      ],
      afterBadge: "After launch",
      afterTitle: "We keep looking after it.",
      price: "On request",
      plans: [
        { name: "Support and maintenance", desc: "Fixes, security and improvements, with an agreed response time." },
        { name: "Managed service", desc: "Hosting, backups and system operation handled by us." },
        { name: "Monthly hours", desc: "10, 20 or 40 hours a month for new features and integrations." },
      ],
    },
    company: {
      badge: "05 / Company",
      title: "Who SW3 is.",
      subtitle: "Company details and public policies, for clients, partners and institutions assessing SW3. Policies are in Portuguese.",
      lead: "We are a Brazilian technology company based in Campina Grande, Paraíba. We make and run our own products, such as Navvier, and build systems for other companies.",
      policy: "Policy",
      policies: [
        { h: "/politicas/privacidade/", t: "Privacy", d: "How we handle personal data." },
        { h: "/politicas/pld-ft/", t: "AML/CFT", d: "Preventing money laundering and terrorist financing." },
        { h: "/politicas/prevencao-a-fraude/", t: "Fraud prevention", d: "How we prevent and handle fraud." },
        { h: "/politicas/kyc/", t: "KYC", d: "How we identify client companies." },
      ],
      allPolicies: "All policies",
      products: "Products",
      card: "Company details",
      cardSub: "Brazilian technology company",
      address: "Address",
      email: "Email",
      meta: "Official Tech Provider",
    },
    contact: {
      badge: "06 / Contact",
      title: "Talk to SW3.",
      subtitle: "Tell us what you need to solve. We reply with the right questions and, when it makes sense, a sketch of the solution.",
      label: "Your message",
      placeholder: "E.g. we run a store and our WhatsApp support is getting out of hand. We want to organize sales by March.",
      hint: "You choose how to send it.",
      whatsapp: "Send on WhatsApp",
      email: "Send by email",
      emailSubject: "Website contact",
      tipsLabel: "It helps to mention",
      tips: [
        { t: "The problem", d: "In a few words, what is stuck today." },
        { t: "How it works today", d: "A spreadsheet, an old system or an AI-built app." },
        { t: "The deadline", d: "If there is a date that matters." },
      ],
    },
    footer: {
      tagline: "AI products and systems that actually work.",
      site: "Site",
      company: "Company",
      product: "Product",
      links: [
        { l: "Products", h: "/produtos/" },
        { l: "Policies (in Portuguese)", h: "/politicas/" },
        { l: "Privacy", h: "/politicas/privacidade/" },
      ],
      country: "Brazil",
    },
  },
};

["pt", "en"].forEach(function(lang) {
  content[lang].cases.items.forEach(function(item, i) { item.stack = STACKS[i]; });
});
