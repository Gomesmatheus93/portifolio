/* =========================================================
   CONTEÚDO — textos e listas do site.
   Tudo com [PREENCHER] aparece destacado em amarelo até você trocar.
   ========================================================= */

window.CONTEUDO = {

  /* ---------- Contato ----------
     Deixe '' (vazio) para mostrar [PREENCHER] no site. */
  contato: {
    email: '',              // ex.: 'contato@firmustech.com.br'
    whatsapp: '',           // só números, com DDI e DDD. Ex.: '5584999999999'
    whatsappTexto: 'Olá, Matheus! Vi seu portfólio e quero conversar sobre um projeto.',
    github: '',             // ex.: 'https://github.com/seu-usuario'
    linkedin: '',           // ex.: 'https://www.linkedin.com/in/seu-usuario'
    instagram: '',          // ex.: 'https://www.instagram.com/seu-usuario'
    local: 'Mossoró, RN · atendimento remoto'
  },

  /* ---------- Frase do cartão em "Sobre" ---------- */
  frase: '[PREENCHER] Uma frase sua sobre como você trabalha.',

  /* ---------- Formação ---------- */
  formacao: [
    { curso: '[PREENCHER] Nome do curso', instituicao: '[PREENCHER] Instituição', periodo: '[PREENCHER] Ano – ano' }
  ],

  /* ---------- Especialidades (chips) ---------- */
  especialidades: [
    'Desenvolvimento web',
    'Design gráfico',
    'Identidade visual',
    'Edição de vídeo',
    '[PREENCHER]'
  ],

  /* ---------- Processo em 5 etapas ----------
     Sugestão inicial: ajuste para o seu jeito de trabalhar. */
  processo: [
    { titulo: 'Conversa',   texto: 'Entendo o objetivo, o público e o que precisa estar pronto.' },
    { titulo: 'Referência', texto: 'Pesquiso o mercado e organizo as ideias antes de abrir qualquer ferramenta.' },
    { titulo: 'Rascunho',   texto: 'Wireframe ou esboço para validar a estrutura com você.' },
    { titulo: 'Produção',   texto: 'Código e arte final, com revisões combinadas.' },
    { titulo: 'Entrega',    texto: 'Publico, entrego os arquivos e acompanho os primeiros dias.' }
  ],

  /* ---------- Ferramentas ----------
     nome: texto exibido · icone (opcional): caminho de um SVG em assets/icones/ */
  ferramentas: {
    codigo: [
      { nome: '[PREENCHER]' },
      { nome: '[PREENCHER]' },
      { nome: '[PREENCHER]' }
      // ex.: { nome: 'HTML' }, { nome: 'JavaScript' }, { nome: 'React' }...
    ],
    design: [
      { nome: '[PREENCHER]' },
      { nome: '[PREENCHER]' },
      { nome: '[PREENCHER]' }
      // ex.: { nome: 'Photoshop' }, { nome: 'Illustrator' }, { nome: 'Figma' }, { nome: 'Premiere' }...
    ]
  },

  /* ---------- Trajetória (acordeão) ----------
     O primeiro item começa aberto. */
  trajetoria: [
    { periodo: '[PREENCHER] Ano – hoje', cargo: 'Desenvolvedor e Designer Gráfico', empresa: 'Firmus Tech', descricao: '[PREENCHER] O que você faz na Firmus Tech.' },
    { periodo: '[PREENCHER]', cargo: '[PREENCHER] Cargo', empresa: '[PREENCHER] Empresa', descricao: '[PREENCHER] O que você fez.' }
  ],

  /* ---------- Comparador "Do rascunho ao final" ----------
     Troque as imagens pelas suas (mesma proporção nas duas de cada par). */
  comparador: {
    tela: {
      antes: 'assets/comparador/flow-esboco.webp',
      depois: 'assets/comparador/flow-tela.webp',
      proporcao: 3 / 2,
      altAntes: 'Esboço a lápis do painel do Firmus Flow: menu lateral, saudação "Bom dia, MatheusGomes", planejamento da semana, cartões de analytics, alcance por dia e itens aguardando aprovação.',
      altDepois: 'O mesmo painel do Firmus Flow pronto: menu lateral com os módulos, planejamento da semana de segunda a sábado, analytics de seguidores, alcance, interações e WhatsApp, e o cartão Cérebro da Marca.',
      legenda: 'Firmus Flow · painel'
    },
    arte: {
      antes: 'assets/comparador/preguica-esboco.webp',
      depois: 'assets/comparador/preguica-arte.webp',
      proporcao: 4 / 5,   // largura / altura (post 4:5)
      altAntes: 'Esboço a lápis de um post: um bicho-preguiça segura uma placa escrita "FECHADO", abaixo do título "Seu perfil faz parecer que você FECHOU".',
      altDepois: 'Arte final do mesmo post: bicho-preguiça realista segurando a placa "FECHADO" sobre um fundo azul desfocado, com o título "Seu perfil faz parecer que você FECHOU" em branco.',
      legenda: 'Post · "Fechou" · @somosfirmos'
    }
  }
};
