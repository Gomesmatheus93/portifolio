/* =========================================================
   PROJETOS — edite só este arquivo para adicionar projetos.

   Como adicionar um projeto:
   1. Crie a pasta  assets/projetos/<slug>/  e coloque as imagens
      (prefira .webp ou .jpg com até ~1600px no lado maior).
   2. Copie um bloco { ... } abaixo, cole no fim da lista e
      troque os campos. Não esqueça a vírgula entre os blocos.
   3. Salve e recarregue a página. Ele aparece na grade,
      nos filtros, na busca e (se destaque: true) na Trajetória.

   Campos:
   slug         identificador único, sem espaços nem acentos (vira o link #projeto/slug)
   titulo       nome do projeto
   categoria    'desenvolvimento' | 'design' | 'video'
   tipo         tipo de peça/produto (ex.: "Site institucional", "Identidade visual", "Reels")
   ano          ex.: '2025'
   resumo       1 frase (aparece na busca e na lista de destaques)
   descricao    texto do projeto; use um array para ter vários parágrafos
   funcao       o que VOCÊ fez no projeto
   ferramentas  lista de tecnologias/ferramentas
   link         endereço do projeto no ar (opcional)
   repositorio  link do GitHub (opcional)
   capa         imagem do cartão (proporção 4:3 fica melhor)
   capaAlt      descrição da capa para leitores de tela
   capaAjuste   'cover' (padrão, preenche o cartão) ou 'contain' (mostra a imagem inteira, bom p/ logos)
   destaque     true para aparecer em "Projetos em destaque"
   galeria      lista de imagens: { src, alt, formato, legenda }
                formato: 'post' (1:1 ou 4:5) | 'story' (9:16) | 'logo' | 'banner' (largo)
                         | 'tela' (print de site/sistema, largura total) | 'livre'
   video        { plataforma: 'youtube' | 'vimeo' | 'arquivo', id: 'ID do vídeo' ou caminho do .mp4,
                  vertical: true se for 9:16 }

   Qualquer texto com [PREENCHER] aparece destacado em amarelo no site.
   ========================================================= */

window.PROJETOS = [
  {
    slug: 'firmus-flow',
    titulo: 'Firmus Flow',
    categoria: 'desenvolvimento',
    tipo: 'Plataforma web de gestão de redes sociais',
    ano: '[PREENCHER]',
    resumo: 'Painel para planejar, criar, aprovar e publicar conteúdo de redes sociais, com analytics da semana.',
    descricao: [
      'Plataforma da Firmus Tech para organizar o conteúdo de redes sociais em um só lugar: planejamento da semana por dia, fluxo de aprovação, criação de carrossel, post, stories e roteiro de reels, programador de publicações, prévia do feed e automação de comentários.',
      'O painel reúne os números da semana (seguidores, alcance, interações e conversas no WhatsApp), o alcance por dia e por formato, e as pautas que aguardam aprovação.',
      '[PREENCHER] Qual problema ele resolve, para quem foi feito e o que mudou depois de entrar em uso.'
    ],
    funcao: '[PREENCHER] Ex.: concepção do produto, design da interface, front-end e back-end',
    ferramentas: ['[PREENCHER]'],
    link: '',
    repositorio: '',
    capa: 'assets/projetos/firmus-flow/capa.webp',
    capaAlt: 'Painel do Firmus Flow com o planejamento da semana e os cartões de analytics',
    destaque: true,
    galeria: [
      { src: 'assets/projetos/firmus-flow/painel.webp', alt: 'Tela do painel do Firmus Flow: menu lateral com os módulos Planejar, Criar, Publicar e Atender; planejamento da semana de segunda a sábado; analytics de seguidores, alcance, interações e conversas no WhatsApp; e a lista de itens aguardando aprovação.', formato: 'tela', legenda: 'Painel · visão semanal' }
    ]
  },

  {
    slug: 'firmus-command',
    titulo: 'Firmus Command',
    categoria: 'desenvolvimento',
    tipo: 'Sistema de comandas para bares e restaurantes',
    ano: '[PREENCHER]',
    resumo: 'Controle de comandas, pedidos, cardápio, caixa e estoque para operação de bares e restaurantes.',
    descricao: [
      'Sistema da Firmus Tech para a operação do salão: a tela de comandas mostra em tempo real quais estão livres, ocupadas ou em pagamento, com o tempo de cada uma e o valor a receber. Também dá para buscar a comanda pelo número ou pelo nome do cliente.',
      'Além da operação (comandas, pedidos, cardápio e caixa), o sistema tem uma área de gestão com resumo do dia, estoque, equipe e marca.',
      '[PREENCHER] Qual problema ele resolve, quem usa e o que mudou depois de entrar em uso.'
    ],
    funcao: '[PREENCHER] Ex.: concepção do produto, design da interface, front-end e back-end',
    ferramentas: ['[PREENCHER]'],
    link: '',
    repositorio: '',
    capa: 'assets/projetos/firmus-command/capa.webp',
    capaAlt: 'Tela de comandas do Firmus Command, com a grade de comandas livres e ocupadas',
    destaque: true,
    galeria: [
      { src: 'assets/projetos/firmus-command/comandas.webp', alt: 'Tela de comandas do Firmus Command: busca por número ou nome, filtros de livres, ocupadas e pagando, e a grade de 50 comandas, com a 01 ocupada mostrando o tempo e o valor.', formato: 'tela', legenda: 'Comandas · operação do salão' }
    ]
  },

  {
    // Terceiro projeto: ainda a definir. Troque os campos quando escolher.
    slug: 'terceiro-projeto',
    titulo: '[PREENCHER] Terceiro projeto',
    categoria: 'design',
    tipo: '[PREENCHER] Tipo de projeto',
    ano: '[PREENCHER]',
    resumo: '[PREENCHER] O que é o projeto em uma frase.',
    descricao: [
      '[PREENCHER] Descrição do projeto.'
    ],
    funcao: '[PREENCHER] O que você fez',
    ferramentas: ['[PREENCHER]'],
    capa: 'assets/projetos/_exemplo/capa-design.svg',
    capaAlt: 'Imagem provisória do terceiro projeto',
    destaque: false,
    // Exemplo de galeria com formatos diferentes (se for design): nenhuma arte é cortada
    galeria: [
      { src: 'assets/projetos/_exemplo/logo.svg',   alt: 'Logo provisório',   formato: 'logo',   legenda: '[PREENCHER] Logo' },
      { src: 'assets/projetos/_exemplo/post.svg',   alt: 'Post provisório',   formato: 'post',   legenda: '[PREENCHER] Post 1:1' },
      { src: 'assets/projetos/_exemplo/story.svg',  alt: 'Story provisório',  formato: 'story',  legenda: '[PREENCHER] Story 9:16' },
      { src: 'assets/projetos/_exemplo/banner.svg', alt: 'Banner provisório', formato: 'banner', legenda: '[PREENCHER] Banner' }
    ]
    // Se for vídeo: categoria: 'video' e  video: { plataforma: 'youtube', id: 'ID_DO_VIDEO', vertical: false }
  }
];
