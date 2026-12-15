/* ============================================================
   CONTEÚDO DO SITE — é AQUI que você edita tudo.
   Não precisa mexer no HTML nem no CSS para trocar textos.
   Itens marcados com "EDITE" são exemplos: troque pelos seus.
   ============================================================ */
window.CONTENT = {
  name: "João Gabriel",
  fullName: "João Gabriel da Silva Veloso",
  status: "Aprendendo TypeScript todos os dias",
  headline: ["Iniciante — Junior 1 em formação,", "construindo em público."],
  intro:
    "Estou no 9º ano e aprendo programação criando coisas de verdade. " +
    "Este site mostra minha evolução: o que já fiz, o que errei e para onde estou indo.",

  about: [
    "Gosto de tecnologia, programação, design gráfico, inteligência artificial e redes de computadores.",
    "Sou iniciante e uso IA como ferramenta para transformar ideias em projetos, entender código e resolver problemas. Aprender com ela faz parte do meu processo.",
    "Também crio visuais (banners, texturas, iluminação, identidade) no Photopea e no Figma. Gosto quando código e design se encontram.",
  ],

  interests: ["TypeScript", "Design gráfico", "Inteligência artificial", "Redes de computadores"],

  // EDITE: troque "when" pelas datas reais (ex.: "Mar 2025").
  timeline: [
    {
      when: "Começo",
      title: "Primeiros passos em programação",
      text: "Comecei a entender como o código funciona e escolhi o TypeScript como minha linguagem principal.",
    },
    {
      when: "12 Dez 26",
      title: "Primeiro bot de Discord",
      text: "Construí bots em TypeScript e aprendi sobre comandos, eventos e organização de um sistema.",
    },
    {
      when: "12 Dez 26",
      title: "APIs de inteligência artificial",
      text: "Passei a integrar APIs de IA aos meus projetos e a usar IA para estudar e depurar.",
    },
    {
      when: "10 Set 26",
      title: "Criação visual",
      text: "Explorei banners, composições, efeitos de luz e identidade visual com Photopea e Figma.",
    },
    {
      when: "15 Dez 26",
      title: "Este portfólio",
      text: "Decidi mostrar minha evolução publicamente, incluindo o que ainda estou aprendendo.",
    },
    {
      when: "Em breve",
      title: "Próximo passo",
      text: "Aprofundar em projetos web completos e, no futuro, em redes de computadores.",
      future: true,
    },
  ],

  // EDITE: níveis de 0 a 100, só para ilustrar a evolução. Seja honesto, isso é parte do charme.
  skills: [
    { name: "TypeScript", level: 45, note: "Linguagem principal" },
    { name: "Design visual", level: 40, note: "Photopea e Figma" },
    { name: "Uso de APIs de IA", level: 35, note: "Integração em projetos" },
    { name: "Redes de computadores", level: 10, note: "Quero aprofundar" },
  ],

  // EDITE: coloque seus projetos reais. "link" pode ser "" se ainda não tiver.
  projects: [
    {
      title: "Hydra Builder",
      status: "Projeto real",
      text: "Bot que utiliza de uma API do Gemini Para fazer servidores de graça.",
      tags: ["TypeScript", "Discord", "IA"],
      link: "",
    },
    {
      title: "Este portfólio",
      status: "Em evolução",
      text: "Site feito para mostrar minha jornada, com linha do tempo, diário de desenvolvimento e animações.",
      tags: ["HTML", "CSS", "JavaScript"],
      link: "",
    },
    {
      title: "Próximo projeto",
      status: "Em breve",
      text: "Espaço reservado. Quando começar algo novo, ele aparece aqui.",
      tags: ["Ideia"],
      link: "",
    },
  ],

  // EDITE: um post por vez, os mais novos primeiro.
  devlog: [
    {
      date: "15 dez 2026",
      title: "Começando meu portfólio",
      text: "Hoje comecei este site. Meu objetivo é registrar o que aprendo, os erros que cometo e como resolvo. Se alguém que está começando também ler, melhor ainda.",
    },
  ],

  contact: {
    text: "Quer conversar, dar uma dica ou trocar ideia sobre tecnologia? Fico feliz em receber mensagens.",
    // EDITE: troque os "#" pelos seus links reais. Links com "#" serão escondidos.
    links: [
      { label: "GitHub", href: "https://github.com/gavuofc-web" },
      { label: "Discord", handle: "gavu12_21" }, // sem link de perfil: mostra o usuário e copia ao clicar
      { label: "E-mail", handle: "gabrieldev213@gmail.com" },
    ],
  },
};
