const produtos = [
  /* películas */
  /* guardar{ 
        nome:"Película TPU HD",
        descricao:"Alta definição e proteção discreta para preservar a aparência original da tela.",
        categoria:"peliculas",
        badge:"MAIS VENDIDA",
        pagina:"../produtos/películas/tpuhd.html",
        imagem:"",
        classe:""
    },
 
    {
        nome:"Película TPU Matte",
        descricao:"Acabamento fosco que reduz reflexos e proporciona um toque mais suave.",
        categoria:"peliculas",
        badge:"TOQUE FOSCO",
        pagina:"individual.html?id=tpumatte",
        imagem:"",
        classe:""
    },

    {
        id:"tpublue",
        nome:"Película TPU Anti-Blue",
        descricao:"Ajuda a reduzir a exposição à luz azul para maior conforto visual.",
        subtitulo:"Película de proteção com tecnologia anti-luz azul, projetada para reduzir a fadiga ocular e melhorar o conforto visual durante o uso prolongado do dispositivo.",
        categoria:"peliculas",
        badge:"FILTRO AZUL",
        badgeClass:"",
        pagina:"individual.html?id=tpublue",
        imagem:"",
        classe:""
        cta:{
        titulo:"Proteção contra a luz azul prejudicial, mantendo a qualidade da imagem e o conforto visual.",
        botao:"Solicitar Informações"
        },
    },

    {
        id:"tpuprivfosca",
        nome:"Película TPU Privacidade Fosca",
        descricao:"Combina privacidade e acabamento fosco para mais conforto visual.",
        subtitulo:"Película de privacidade com acabamento fosco, projetada para oferecer proteção visual eficiente e conforto durante o uso.",
        categoria:"peliculas",
        badge:"PRIVACIDADE FOSCA",
        badgeClass:"badge-destaque",
        pagina:"individual.html?id=tpuprivfosca",
        imagem:"",
        classe:""
    },

    {  id:"tpuprivlisa",
        nome:"Película TPU Privacidade Lisa",
        descricao:"Proteção visual eficiente para manter o conteúdo da tela mais reservado.",
        subtitulo:"Película de privacidade com acabamento liso, projetada para oferecer proteção visual eficiente e conforto durante o uso.",
        categoria:"peliculas",
        badge:"PRIVACIDADE",
        pagina:"individual.html?id=tpuprivlisa",
        imagem:"",
        classe:""
    },
*/
  {
    id: "japonesa",
    destaque: true,
    nome: "Película Japonesa TPU Privacidade Fosca",
    descricao:
      "Engenharia avançada e acabamento refinado para proteção e privacidade sem concessões.",
    subtitulo:
      "Película premium com tecnologia de privacidade, acabamento fosco sofisticado e material de alta qualidade para máxima proteção e conforto.",
    categoria: "peliculas",
    badge: "PREMIUM",
    badgeClass: "badge-premium",
    pagina: "./individual.html?id=japonesa",
    imagem: "./imagens/produtos/japonesa.webp",
    classe: "img-japonesa",
    cta: {
      titulo:
        "A escolha ideal para quem busca privacidade, acabamento premium e a melhor experiência de proteção disponível.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Material Premium de Alta Espessura",
        texto:
          "Construída com um TPU de qualidade superior, oferece maior robustez, estabilidade e acabamento refinado.",
      },
      {
        titulo: "Privacidade Avançada",
        texto:
          "Limita a visualização da tela em ângulos laterais, protegendo informações pessoais em ambientes públicos.",
      },
      {
        titulo: "Acabamento Fosco Premium",
        texto:
          "Reduz reflexos e proporciona uma experiência de toque mais suave e confortável durante o uso.",
      },
      {
        titulo: "Cobertura de Alta Precisão",
        texto:
          "Desenvolvida para oferecer excelente encaixe e acabamento, valorizando o design original do aparelho.",
      },
    ],
    stats: [
      {
        nome: "Privacidade",
        valor: 100,
      },
      {
        nome: "Qualidade do Material",
        valor: 97,
      },
      {
        nome: "Experiência Premium",
        valor: 100,
      },
      {
        nome: "Controle de Reflexos",
        valor: 100,
      },
      {
        nome: "Durabilidade",
        valor: 95,
      },
    ],
  },

  {
    id: "basicfosco",
    nome: "Película Basic Fosco",
    descricao: "Acabamento fosco com redução de reflexos e marcas de dedo.",
    subtitulo:
      "Proteção essencial com acabamento fosco, reduzindo reflexos e proporcionando uma experiência mais confortável no dia a dia.",
    categoria: "peliculas",
    badge: "FOSCA",
    badgeClass: "badge-comum",
    pagina: "./individual.html?id=basicfosco",
    imagem: "./imagens/produtos/basicfosco.webp",
    classe: "img-basicfosco",
    cta: {
      titulo:
        "Uma opção equilibrada para quem busca proteção, conforto e ótimo custo-benefício.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Acabamento Fosco",
        texto:
          "Reduz reflexos incômodos da tela e melhora a visualização em ambientes iluminados.",
      },
      {
        titulo: "Toque Confortável",
        texto:
          "Superfície agradável ao deslizar, proporcionando uma navegação mais suave.",
      },
      {
        titulo: "Proteção para o Uso Diário",
        texto:
          "Ajuda a preservar a tela contra riscos e desgastes causados pela rotina.",
      },
      {
        titulo: "Excelente Custo-Benefício",
        texto:
          "Uma solução prática para quem busca proteção e conforto sem abrir mão da economia.",
      },
    ],
    stats: [
      {
        nome: "Controle de Reflexos",
        valor: 85,
      },
      {
        nome: "Conforto Visual",
        valor: 82,
      },
      {
        nome: "Suavidade ao Toque",
        valor: 80,
      },
      {
        nome: "Proteção Diária",
        valor: 88,
      },
      {
        nome: "Custo-Benefício",
        valor: 95,
      },
    ],
  },

  {
    id: "basichd",
    nome: "Película Basic HD",
    descricao:
      "Proteção eficiente com transparência e excelente visualização da tela.",
    subtitulo:
      "Transparência cristalina e proteção confiável para quem busca preservar a experiência original da tela.",
    categoria: "peliculas",
    badge: "ESSENCIAL",
    badgeClass: "badge-comum",
    pagina: "./individual.html?id=basichd",
    imagem: "./imagens/produtos/basichd.webp",
    classe: "img-basichd",
    cta: {
      titulo:
        "Proteção transparente para quem deseja manter a qualidade original da tela.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Alta Transparência",
        texto:
          "Mantém as cores, brilho e nitidez da tela com excelente fidelidade visual.",
      },
      {
        titulo: "Proteção Essencial",
        texto:
          "Ajuda a reduzir riscos e desgastes causados pelo uso diário do aparelho.",
      },
      {
        titulo: "Visual Discreto",
        texto:
          "Acabamento transparente que preserva a aparência original da tela.",
      },
      {
        titulo: "Excelente Custo-Benefício",
        texto:
          "Uma solução prática para quem busca proteção confiável sem abrir mão da economia.",
      },
    ],
    stats: [
      {
        nome: "Nitidez da Imagem",
        valor: 100,
      },
      {
        nome: "Fidelidade de Cores",
        valor: 98,
      },
      {
        nome: "Proteção Diária",
        valor: 88,
      },
      {
        nome: "Transparência",
        valor: 100,
      },
      {
        nome: "Custo-Benefício",
        valor: 95,
      },
    ],
  },
  /*
    {
        nome:"Película EPU Ultra Privacidade Fosca",
        descricao:"Acabamento fosco, proteção contra olhares laterais e regeneração para maior durabilidade.",
        categoria:"peliculas",
        badge:"EPU PREMIUM",
        pagina:"individual.html?id=epufosca",
        imagem:"../imagens/películas/epufosca.png",
        classe:"img-epufosca"
    },

    {
        nome:"Película EPU Ultra Privacidade Lisa",
        descricao:"Privacidade e tecnologia de regeneração que ajuda a manter a película sempre com ótima aparência.",
        categoria:"peliculas",
        badge:"EPU PREMIUM",
        pagina:"individual.html?id=epulisa",
        imagem:"../imagens/películas/epufosca.png",
        classe:"img-epufosca"
    },
*/
  {
    id: "neofosco",
    nome: "Película Neogrip Fosco",
    descricao: "Mais firmeza ao toque com acabamento fosco elegante.",
    subtitulo:
      "Película traseira com acabamento fosco e textura confortável, desenvolvida para proporcionar mais segurança e firmeza ao segurar o aparelho.",
    categoria: "peliculas",
    badge: "GRIP FOSCO",
    badgeClass: "badge-destaque",
    pagina: "./individual.html?id=neofosco",
    imagem: "./imagens/produtos/neogripfosco.webp",
    classe: "img-neogripfosco",
    cta: {
      titulo:
        "Mais firmeza, conforto e proteção para a traseira do seu smartphone.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Mais Segurança na Pegada",
        texto:
          "A textura da NeoGrip melhora a aderência do aparelho, reduzindo o risco de escorregões acidentais.",
      },
      {
        titulo: "Acabamento Fosco Premium",
        texto:
          "Visual moderno e discreto, com toque agradável e menor incidência de marcas de dedo.",
      },
      {
        titulo: "Proteção para a Traseira",
        texto:
          "Ajuda a preservar a parte traseira do aparelho contra riscos e desgastes do uso diário.",
      },
      {
        titulo: "Conforto no Uso Diário",
        texto:
          "Desenvolvida para tornar o manuseio mais confortável durante longos períodos de uso.",
      },
    ],
    stats: [
      {
        nome: "Aderência",
        valor: 100,
      },
      {
        nome: "Conforto ao Segurar",
        valor: 98,
      },
      {
        nome: "Resistência a Marcas",
        valor: 95,
      },
      {
        nome: "Proteção da Traseira",
        valor: 92,
      },
      {
        nome: "Acabamento Premium",
        valor: 92,
      },
    ],
  },
  /*
    {
        id:"neolisa",
        nome:"Película Neogrip Lisa",
        descricao:"Maior aderência ao segurar o aparelho, reduzindo o risco de quedas.",
        categoria:"peliculas",
        badge:"ANTIDERRAPANTE",
        pagina:"individual.html?id=neolisa",
        imagem:"../imagens/películas/neogripfosco.webp",
        classe:"img-neogripfosco"
    },
*/
  {
    id: "golden",
    destaque: true,
    nome: "Película Golden Lines",
    descricao:
      "Proteção traseira com detalhes dourados exclusivos que destacam o visual do aparelho.",
    subtitulo:
      "Design sofisticado com detalhes dourados e acabamento transparente, criado para valorizar a estética original do aparelho sem abrir mão da proteção.",
    categoria: "peliculas",
    badge: "EXCLUSIVA",
    badgeClass: "badge-destaque",
    pagina: "./individual.html?id=golden",
    imagem: "./imagens/produtos/golden.webp",
    classe: "img-golden",
    cta: {
      titulo:
        "Transforme a aparência do seu smartphone com um acabamento elegante e exclusivo.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Design Exclusivo",
        texto:
          "Linhas douradas cuidadosamente aplicadas para criar um visual elegante e diferenciado.",
      },
      {
        titulo: "Visual Transparente",
        texto:
          "Mantém a aparência original do smartphone visível enquanto adiciona um toque premium.",
      },
      {
        titulo: "Proteção para a Traseira",
        texto:
          "Ajuda a preservar a superfície do aparelho contra riscos e desgastes do uso diário.",
      },
      {
        titulo: "Acabamento Sofisticado",
        texto:
          "Combina proteção e estilo para quem busca personalização sem exageros.",
      },
    ],

    stats: [
      {
        nome: "Estilo",
        valor: 100,
      },
      {
        nome: "Exclusividade",
        valor: 98,
      },
      {
        nome: "Acabamento Premium",
        valor: 92,
      },
      {
        nome: "Proteção da Traseira",
        valor: 90,
      },
      {
        nome: "Preservação do Design Original",
        valor: 87,
      },
    ],
  },

  {
    id: "uvfosca",
    nome: "Película UV Fosca",
    descricao:
      "Menos reflexos, toque agradável e mais conforto durante o uso diário.",
    subtitulo: "Mais conforto visual e toque suave para o uso diário.",
    categoria: "peliculas",
    badge: "ANTIREFLEXO",
    badgeClass: "badge-comum",
    pagina: "./individual.html?id=uvfosca",
    imagem: "./imagens/produtos/uvfosca.webp",
    classe: "img-uvfosca",
    cta: {
      titulo:
        "Reduza reflexos, aumente o conforto visual e aproveite uma experiência de uso superior.",
      botao: "Solicitar Orçamento",
    },
    features: [
      {
        titulo: "Visual Mais Limpo",
        texto:
          "O acabamento fosco ajuda a disfarçar impressões digitais e manchas causadas pelo uso diário.",
      },
      {
        titulo: "Menos Cansaço Visual",
        texto:
          "A redução de reflexos contribui para uma visualização mais confortável em ambientes iluminados.",
      },
      {
        titulo: "Experiência Natural ao Toque",
        texto:
          "Superfície suave que proporciona maior controle durante a navegação e digitação.",
      },
      {
        titulo: "Ideal para Ambientes Externos",
        texto:
          "Melhora a legibilidade da tela sob luz intensa, tornando o uso mais agradável ao ar livre.",
      },
    ],
    stats: [
      {
        nome: "Controle de Reflexos",
        valor: 100,
      },
      {
        nome: "Nitidez da Imagem",
        valor: 80,
      },
      {
        nome: "Resistência a Marcas",
        valor: 87,
      },
      {
        nome: "Leitura em Ambientes Claros",
        valor: 97,
      },
      {
        nome: "Acabamento Premium",
        valor: 92,
      },
    ],
  },

  {
    id: "uvhd",
    nome: "Película UV Transparente",
    descricao:
      "Transparência cristalina que preserva as cores e a nitidez da tela.",
    subtitulo:
      "Proteção transparente de alta definição que preserva a qualidade original da tela sem alterar cores, brilho ou nitidez.",
    categoria: "peliculas",
    badge: "CRISTALINA",
    badgeClass: "badge-comum",
    pagina: "./individual.html?id=uvhd",
    imagem: "./imagens/produtos/uvhd.webp",
    classe: "img-uvfosca",
    cta: {
      titulo:
        "Preserve a qualidade original da tela com proteção transparente e alta definição.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Transparência Cristalina",
        texto:
          "Mantém a aparência original da tela com excelente fidelidade visual e máxima clareza.",
      },
      {
        titulo: "Cores Vibrantes",
        texto:
          "Preserva a intensidade das cores e o brilho natural do display para uma experiência autêntica.",
      },
      {
        titulo: "Alta Sensibilidade ao Toque",
        texto:
          "Mantém a resposta rápida e precisa da tela para navegação, digitação e jogos.",
      },
      {
        titulo: "Proteção para o Dia a Dia",
        texto:
          "Ajuda a proteger a tela contra riscos e desgastes causados pelo uso cotidiano.",
      },
    ],

    stats: [
      {
        nome: "Nitidez da Imagem",
        valor: 100,
      },
      {
        nome: "Fidelidade de Cores",
        valor: 100,
      },
      {
        nome: "Transparência",
        valor: 100,
      },
      {
        nome: "Sensibilidade ao Toque",
        valor: 98,
      },
      {
        nome: "Brilho Original",
        valor: 98,
      },
    ],
  },

  {
    id: "uvprivlisa",
    nome: "Película UV Privacidade Lisa",
    descricao:
      "Proteção contra olhares laterais sem comprometer a qualidade da imagem.",
    subtitulo:
      "Proteção e privacidade em um único produto, limitando a visualização lateral da tela sem comprometer a nitidez da imagem.",
    categoria: "peliculas",
    badge: "PRIVACIDADE",
    badgeClass: "badge-comum",
    pagina: "./individual.html?id=uvprivlisa",
    imagem: "./imagens/produtos/uvprivlisa.webp",
    classe: "img-uvprivlisa",
    cta: {
      titulo:
        "Proteja suas informações sem abrir mão da qualidade e da nitidez da tela.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Privacidade Lateral",
        texto:
          "Reduz a visualização da tela por pessoas ao redor, protegendo informações pessoais em locais públicos.",
      },
      {
        titulo: "Alta Definição",
        texto:
          "Mantém excelente nitidez e qualidade de imagem para uma experiência visual confortável.",
      },
      {
        titulo: "Acabamento Transparente",
        texto:
          "Preserva o brilho e as cores originais da tela sem alterar sua aparência.",
      },
      {
        titulo: "Proteção para o Dia a Dia",
        texto:
          "Ajuda a proteger a superfície da tela contra riscos e desgastes causados pelo uso cotidiano.",
      },
    ],

    stats: [
      {
        nome: "Privacidade",
        valor: 98,
      },
      {
        nome: "Nitidez da Imagem",
        valor: 95,
      },
      {
        nome: "Fidelidade de Cores",
        valor: 94,
      },
      {
        nome: "Proteção Diária",
        valor: 92,
      },
      {
        nome: "Sensibilidade ao Toque",
        valor: 98,
      },
      {
        nome: "Brilho Original",
        valor: 92,
      },
    ],
  },

  {
    id: "uvprivfosca",
    nome: "Película UV Privacidade Fosca",
    descricao:
      "Privacidade e acabamento fosco para uma experiência mais confortável.",
    subtitulo:
      "Privacidade avançada e acabamento fosco em uma única película, reduzindo reflexos e protegendo informações sensíveis contra olhares laterais.",
    categoria: "peliculas",
    badge: "PRIVACIDADE",
    badgeClass: "badge-comum",
    pagina: "./individual.html?id=uvprivfosca",
    imagem: "./imagens/produtos/uvprivfosca.webp",
    classe: "img-uvprivfosca",
    cta: {
      titulo:
        "Mais privacidade, menos reflexos e uma experiência de uso muito mais confortável.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Privacidade Lateral",
        texto:
          "Limita a visualização da tela em ângulos laterais, ajudando a proteger informações pessoais e profissionais.",
      },
      {
        titulo: "Controle de Reflexos",
        texto:
          "O acabamento fosco reduz o brilho excessivo da tela, proporcionando uma visualização mais confortável.",
      },
      {
        titulo: "Toque Suave",
        texto:
          "Superfície agradável ao deslizar, oferecendo maior conforto durante a navegação e digitação.",
      },
      {
        titulo: "Uso Mais Discreto",
        texto:
          "Ideal para ambientes públicos, escritórios e transporte, aumentando a privacidade durante o uso.",
      },
    ],
    stats: [
      {
        nome: "Privacidade",
        valor: 100,
      },
      {
        nome: "Controle de Reflexos",
        valor: 98,
      },
      {
        nome: "Conforto Visual",
        valor: 96,
      },
      {
        nome: "Discrição em Ambientes Públicos",
        valor: 100,
      },
      {
        nome: "Experiência ao Toque",
        valor: 94,
      },
      {
        nome: "Proteção Diária",
        valor: 92,
      },
    ],
  },

  {
    "id": "fortis-transparente",
    "nome": "Película Japonesa TPU Transparente",
    "descricao": "Tecnologia japonesa com precisão no acabamento e máxima durabilidade.",
    "subtitulo": "Película Fortis transparente em TPU de 0,35 mm, a versão transparente da linha japonesa, com proteção premium e alta resistência.",
    "categoria": "peliculas",
    "badge": "PREMIUM",
    "badgeClass": "badge-premium",
    "pagina": "./individual.html?id=fortis-transparente",
    "imagem": "./imagens/produtos/fortis-transparente.webp",
    "classe": "",
    "cta": {
      "titulo": "Leve a tecnologia japonesa para a proteção dos seus clientes.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Tecnologia Japonesa",
        "texto": "TPU premium com precisão no acabamento e alta durabilidade."
      },
      {
        "titulo": "Alta Espessura",
        "texto": "São 0,35 mm de proteção, em folhas de 180 x 120 mm."
      },
      {
        "titulo": "Toque Suave",
        "texto": "Superfície agradável ao deslizar os dedos, com cobertura completa da tela."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a tela dos riscos e das batidas do dia a dia."
      }
    ],
    "stats": [
      {
        "nome": "Proteção Diária",
        "valor": 97
      },
      {
        "nome": "Qualidade do Material",
        "valor": 97
      },
      {
        "nome": "Durabilidade",
        "valor": 95
      },
      {
        "nome": "Transparência",
        "valor": 93
      },
      {
        "nome": "Sensibilidade ao Toque",
        "valor": 90
      }
    ]
  },
  {
    "id": "cromatica",
    "nome": "Película Cromática",
    "descricao": "Acabamento iridescente com tecnologia autorreparável.",
    "subtitulo": "Película em TPU iridescente para a traseira do aparelho, que muda de cor conforme a luz, com proteção premium e tecnologia autorreparável.",
    "categoria": "peliculas",
    "badge": "IRIDESCENTE",
    "badgeClass": "badge-destaque",
    "pagina": "./individual.html?id=cromatica",
    "imagem": "./imagens/produtos/cromatica.webp",
    "classe": "",
    "cta": {
      "titulo": "Ofereça um acabamento que chama a atenção no balcão.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "TPU Iridescente",
        "texto": "As cores mudam conforme a luz e o ângulo, para um visual exclusivo."
      },
      {
        "titulo": "Autorreparável",
        "texto": "O material se recupera de marcas leves do uso diário."
      },
      {
        "titulo": "Resistente a Impactos",
        "texto": "Proteção premium para o aparelho no dia a dia."
      },
      {
        "titulo": "190 x 120 mm",
        "texto": "Folha com espessura de 0,16 mm, para recortar na medida do aparelho."
      }
    ],
    "stats": [
      {
        "nome": "Estilo",
        "valor": 98
      },
      {
        "nome": "Exclusividade",
        "valor": 95
      },
      {
        "nome": "Acabamento Premium",
        "valor": 93
      },
      {
        "nome": "Proteção da Traseira",
        "valor": 90
      },
      {
        "nome": "Regeneração",
        "valor": 85
      }
    ]
  },
  {
    "id": "coreana",
    "nome": "Película Coreana Transparente",
    "descricao": "Tecnologia premium coreana com transparência e toque suave.",
    "subtitulo": "Película transparente em TPU com tecnologia premium coreana, para proteger a tela e manter a aparência original do aparelho.",
    "categoria": "peliculas",
    "badge": "TECNOLOGIA COREANA",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=coreana",
    "imagem": "./imagens/produtos/coreana.webp",
    "classe": "",
    "cta": {
      "titulo": "Tenha a linha coreana entre as opções da sua loja.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Tecnologia Coreana",
        "texto": "TPU premium desenvolvido para unir proteção e transparência."
      },
      {
        "titulo": "Toque Suave",
        "texto": "Superfície agradável ao deslizar os dedos, com cobertura completa da tela."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a tela dos riscos e das batidas do dia a dia."
      },
      {
        "titulo": "180 x 120 mm",
        "texto": "Folha com espessura de 0,16 mm, para recortar na medida do aparelho."
      }
    ],
    "stats": [
      {
        "nome": "Transparência",
        "valor": 98
      },
      {
        "nome": "Nitidez da Imagem",
        "valor": 97
      },
      {
        "nome": "Qualidade do Material",
        "valor": 94
      },
      {
        "nome": "Suavidade ao Toque",
        "valor": 92
      },
      {
        "nome": "Proteção Diária",
        "valor": 90
      }
    ]
  },
  {
    "id": "tpu-hd",
    "nome": "Película TPU HD",
    "descricao": "Alta definição e proteção discreta para preservar a aparência original da tela.",
    "subtitulo": "Película transparente em TPU que protege a tela sem mudar as cores, o brilho e a nitidez da imagem.",
    "categoria": "peliculas",
    "badge": "ALTA DEFINIÇÃO",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=tpu-hd",
    "imagem": "./imagens/produtos/hidrogel-hd.webp",
    "classe": "",
    "cta": {
      "titulo": "Proteção transparente para quem quer manter a tela como ela é.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Transparência HD",
        "texto": "Mantém as cores e a nitidez da tela, com proteção discreta."
      },
      {
        "titulo": "Toque Suave",
        "texto": "Superfície agradável ao deslizar os dedos, com cobertura completa da tela."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a tela dos riscos e das batidas do dia a dia."
      },
      {
        "titulo": "180 x 120 mm",
        "texto": "Folha com espessura de 0,16 mm, para recortar na medida do aparelho."
      }
    ],
    "stats": [
      {
        "nome": "Nitidez da Imagem",
        "valor": 98
      },
      {
        "nome": "Transparência",
        "valor": 98
      },
      {
        "nome": "Fidelidade de Cores",
        "valor": 97
      },
      {
        "nome": "Sensibilidade ao Toque",
        "valor": 96
      },
      {
        "nome": "Proteção Diária",
        "valor": 90
      }
    ]
  },
  {
    "id": "tpu-matte",
    "nome": "Película TPU Matte",
    "descricao": "Acabamento fosco que reduz reflexos e proporciona um toque mais suave.",
    "subtitulo": "Película em TPU com acabamento fosco, indicada para quem usa o aparelho em ambientes claros e quer menos marcas de dedo.",
    "categoria": "peliculas",
    "badge": "TOQUE FOSCO",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=tpu-matte",
    "imagem": "./imagens/produtos/hidrogel-fosca.webp",
    "classe": "",
    "cta": {
      "titulo": "Mais conforto para usar a tela em qualquer ambiente.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Menos Reflexos",
        "texto": "O acabamento fosco melhora a visualização em ambientes iluminados."
      },
      {
        "titulo": "Menos Marcas de Dedo",
        "texto": "A superfície fosca disfarça as impressões digitais do uso diário."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a tela dos riscos e das batidas do dia a dia."
      },
      {
        "titulo": "180 x 120 mm",
        "texto": "Folha com espessura de 0,16 mm, para recortar na medida do aparelho."
      }
    ],
    "stats": [
      {
        "nome": "Controle de Reflexos",
        "valor": 90
      },
      {
        "nome": "Proteção Diária",
        "valor": 90
      },
      {
        "nome": "Resistência a Marcas",
        "valor": 88
      },
      {
        "nome": "Conforto Visual",
        "valor": 88
      },
      {
        "nome": "Suavidade ao Toque",
        "valor": 86
      }
    ]
  },
  {
    "id": "tpu-antiblue",
    "nome": "Película TPU Anti-Blue",
    "descricao": "Ajuda a reduzir a exposição à luz azul para maior conforto visual.",
    "subtitulo": "Película em TPU com filtro de luz azul, para quem passa muitas horas na frente da tela.",
    "categoria": "peliculas",
    "badge": "FILTRO AZUL",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=tpu-antiblue",
    "imagem": "./imagens/produtos/antiblue.webp",
    "classe": "",
    "cta": {
      "titulo": "Mais conforto visual para quem não larga a tela.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Filtro de Luz Azul",
        "texto": "Ajuda a reduzir a luz azul emitida pela tela durante o uso prolongado."
      },
      {
        "titulo": "Toque Suave",
        "texto": "Superfície agradável ao deslizar os dedos, com cobertura completa da tela."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a tela dos riscos e das batidas do dia a dia."
      },
      {
        "titulo": "180 x 120 mm",
        "texto": "Folha com espessura de 0,16 mm, para recortar na medida do aparelho."
      }
    ],
    "stats": [
      {
        "nome": "Sensibilidade ao Toque",
        "valor": 95
      },
      {
        "nome": "Conforto Visual",
        "valor": 94
      },
      {
        "nome": "Nitidez da Imagem",
        "valor": 92
      },
      {
        "nome": "Proteção Diária",
        "valor": 90
      },
      {
        "nome": "Fidelidade de Cores",
        "valor": 85
      }
    ]
  },
  {
    "id": "neogrip-transparente",
    "nome": "Película Neogrip Transparente",
    "descricao": "Maior aderência ao segurar o aparelho, reduzindo o risco de quedas.",
    "subtitulo": "Película para a traseira do aparelho, em TPU transparente com textura jateada, que dá firmeza na mão e mantém a cor original à mostra.",
    "categoria": "peliculas",
    "badge": "ANTIDERRAPANTE",
    "badgeClass": "badge-destaque",
    "pagina": "./individual.html?id=neogrip-transparente",
    "imagem": "./imagens/produtos/neogrip-transparente.webp",
    "classe": "",
    "cta": {
      "titulo": "Mais firmeza na mão, sem esconder o aparelho.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Mais Firmeza na Mão",
        "texto": "A textura jateada melhora a aderência e ajuda a evitar escorregões."
      },
      {
        "titulo": "Alta Fixação",
        "texto": "Feita para fixar bem também em aparelhos com traseira fosca."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a traseira dos riscos e das batidas do dia a dia."
      },
      {
        "titulo": "180 x 120 mm",
        "texto": "Folha com espessura de 0,16 mm, para recortar na medida do aparelho."
      }
    ],
    "stats": [
      {
        "nome": "Aderência",
        "valor": 95
      },
      {
        "nome": "Conforto ao Segurar",
        "valor": 95
      },
      {
        "nome": "Preservação do Design Original",
        "valor": 94
      },
      {
        "nome": "Proteção da Traseira",
        "valor": 92
      },
      {
        "nome": "Resistência a Marcas",
        "valor": 90
      }
    ]
  },
  {
    "id": "pelicula-branca",
    "nome": "Película Branca para Impressão",
    "descricao": "Película branca para imprimir fotos e personalizar aparelhos.",
    "subtitulo": "Película branca para a traseira do aparelho, feita para a sua loja imprimir peças personalizadas com fotos, nomes e artes do cliente.",
    "categoria": "peliculas",
    "badge": "PERSONALIZAÇÃO",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=pelicula-branca",
    "imagem": "./imagens/produtos/branca.webp",
    "classe": "",
    "cta": {
      "titulo": "Transforme a foto do cliente em uma película exclusiva.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Feita para Imprimir",
        "texto": "Base branca que recebe fotos, nomes e artes personalizadas."
      },
      {
        "titulo": "Mais uma Venda na Loja",
        "texto": "Personalização para oferecer junto com a proteção do aparelho."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a traseira dos riscos e das batidas do dia a dia."
      },
      {
        "titulo": "180 x 120 mm",
        "texto": "Folha com espessura de 0,16 mm, para recortar na medida do aparelho."
      }
    ],
    "stats": [
      {
        "nome": "Personalização",
        "valor": 100
      },
      {
        "nome": "Qualidade da Impressão",
        "valor": 90
      },
      {
        "nome": "Proteção da Traseira",
        "valor": 90
      },
      {
        "nome": "Acabamento",
        "valor": 88
      }
    ]
  },
  {
    "id": "epu-privacidade-lisa",
    "nome": "Película EPU Ultra Privacidade Lisa",
    "descricao": "Privacidade e tecnologia de regeneração que ajuda a manter a película sempre com ótima aparência.",
    "subtitulo": "Película em Ultra EPU de 0,25 mm com privacidade e acabamento liso. O material se restaura de marcas leves em até 60 segundos.",
    "categoria": "peliculas",
    "badge": "REGENERATIVA",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=epu-privacidade-lisa",
    "imagem": "./imagens/produtos/epu-lisa.webp",
    "classe": "",
    "cta": {
      "titulo": "Privacidade com a tela lisa e uma película que se regenera.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Regeneração em até 60 Segundos",
        "texto": "O Ultra EPU se restaura das marcas leves do uso diário."
      },
      {
        "titulo": "Contra Olhares Laterais",
        "texto": "Quem está ao lado enxerga a tela escura. Quem usa o aparelho vê o conteúdo de frente."
      },
      {
        "titulo": "Acabamento Liso",
        "texto": "Toque liso e imagem nítida para quem olha a tela de frente."
      },
      {
        "titulo": "180 x 120 mm",
        "texto": "Folha com espessura de 0,25 mm, para recortar na medida do aparelho."
      }
    ],
    "stats": [
      {
        "nome": "Privacidade",
        "valor": 94
      },
      {
        "nome": "Regeneração",
        "valor": 96
      },
      {
        "nome": "Sensibilidade ao Toque",
        "valor": 95
      },
      {
        "nome": "Proteção Diária",
        "valor": 94
      },
      {
        "nome": "Nitidez da Imagem",
        "valor": 90
      }
    ]
  },
  {
    "id": "epu-privacidade-fosca",
    "nome": "Película EPU Ultra Privacidade Fosca",
    "descricao": "Acabamento fosco, proteção contra olhares laterais e regeneração para maior durabilidade.",
    "subtitulo": "Película em Ultra EPU de 0,25 mm com privacidade e acabamento fosco. O material se restaura de marcas leves em até 60 segundos.",
    "categoria": "peliculas",
    "badge": "REGENERATIVA",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=epu-privacidade-fosca",
    "imagem": "./imagens/produtos/epu-fosca.webp",
    "classe": "",
    "cta": {
      "titulo": "Privacidade, toque fosco e uma película que se regenera.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Regeneração em até 60 Segundos",
        "texto": "O Ultra EPU se restaura das marcas leves do uso diário."
      },
      {
        "titulo": "Contra Olhares Laterais",
        "texto": "Quem está ao lado enxerga a tela escura. Quem usa o aparelho vê o conteúdo de frente."
      },
      {
        "titulo": "Acabamento Fosco",
        "texto": "Reduz reflexos e disfarça as marcas de dedo."
      },
      {
        "titulo": "180 x 120 mm",
        "texto": "Folha com espessura de 0,25 mm, para recortar na medida do aparelho."
      }
    ],
    "stats": [
      {
        "nome": "Privacidade",
        "valor": 95
      },
      {
        "nome": "Regeneração",
        "valor": 96
      },
      {
        "nome": "Controle de Reflexos",
        "valor": 95
      },
      {
        "nome": "Proteção Diária",
        "valor": 94
      },
      {
        "nome": "Resistência a Marcas",
        "valor": 90
      }
    ]
  },
  {
    "id": "tablet-transparente",
    "nome": "Película Tablet Transparente",
    "descricao": "Proteção transparente em folha grande para tablets.",
    "subtitulo": "Película transparente em TPU com folha de 200 x 300 mm, para recortar na medida dos tablets dos seus clientes.",
    "categoria": "peliculas",
    "badge": "TABLET",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=tablet-transparente",
    "imagem": "./imagens/produtos/tablet-hd.webp",
    "classe": "",
    "cta": {
      "titulo": "Atenda também quem chega com um tablet na mão.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "200 x 300 mm",
        "texto": "Folha grande com espessura de 0,16 mm, para cobrir telas de tablets."
      },
      {
        "titulo": "Transparência HD",
        "texto": "Mantém as cores e a nitidez da tela, com proteção discreta."
      },
      {
        "titulo": "Toque Suave",
        "texto": "Superfície agradável ao deslizar os dedos, com cobertura completa da tela."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a tela dos riscos e das batidas do dia a dia."
      }
    ],
    "stats": [
      {
        "nome": "Nitidez da Imagem",
        "valor": 98
      },
      {
        "nome": "Transparência",
        "valor": 98
      },
      {
        "nome": "Fidelidade de Cores",
        "valor": 97
      },
      {
        "nome": "Sensibilidade ao Toque",
        "valor": 95
      },
      {
        "nome": "Proteção Diária",
        "valor": 90
      }
    ]
  },
  {
    "id": "tablet-fosca",
    "nome": "Película Tablet Fosca",
    "descricao": "Acabamento fosco em folha grande para tablets.",
    "subtitulo": "Película fosca em TPU com folha de 200 x 300 mm, para ler, estudar e trabalhar no tablet com menos reflexos.",
    "categoria": "peliculas",
    "badge": "TABLET",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=tablet-fosca",
    "imagem": "./imagens/produtos/tablet-fosca.webp",
    "classe": "",
    "cta": {
      "titulo": "Menos reflexos para quem lê e trabalha no tablet.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "200 x 300 mm",
        "texto": "Folha grande com espessura de 0,16 mm, para cobrir telas de tablets."
      },
      {
        "titulo": "Menos Reflexos",
        "texto": "O acabamento fosco melhora a leitura em ambientes iluminados."
      },
      {
        "titulo": "Toque Suave",
        "texto": "Superfície agradável ao deslizar os dedos, com cobertura completa da tela."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a tela dos riscos e das batidas do dia a dia."
      }
    ],
    "stats": [
      {
        "nome": "Leitura em Ambientes Claros",
        "valor": 92
      },
      {
        "nome": "Controle de Reflexos",
        "valor": 90
      },
      {
        "nome": "Conforto Visual",
        "valor": 90
      },
      {
        "nome": "Proteção Diária",
        "valor": 90
      },
      {
        "nome": "Resistência a Marcas",
        "valor": 88
      }
    ]
  },
  {
    "id": "macbook",
    "nome": "Película MacBook Fosca ou Transparente",
    "descricao": "Proteção para a tela do MacBook, na versão fosca ou transparente.",
    "subtitulo": "Película com folha de 360 x 220 mm para telas de MacBook, disponível com acabamento fosco ou transparente.",
    "categoria": "peliculas",
    "badge": "NOTEBOOK",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=macbook",
    "imagem": "./imagens/produtos/macbook.webp",
    "classe": "",
    "cta": {
      "titulo": "Leve a proteção Smart Shield também para o MacBook.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "360 x 220 mm",
        "texto": "Folha com espessura de 0,16 mm, no tamanho das telas de MacBook."
      },
      {
        "titulo": "Fosca ou Transparente",
        "texto": "Escolha entre menos reflexos ou a imagem original da tela."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a tela dos riscos e das batidas do dia a dia."
      }
    ],
    "stats": [
      {
        "nome": "Leitura em Ambientes Claros (fosca)",
        "valor": 92
      },
      {
        "nome": "Controle de Reflexos (fosca)",
        "valor": 90
      },
      {
        "nome": "Conforto Visual",
        "valor": 90
      },
      {
        "nome": "Proteção Diária",
        "valor": 90
      },
      {
        "nome": "Resistência a Marcas (fosca)",
        "valor": 88
      }
    ]
  },
  {
    "id": "macbook-coreana",
    "nome": "Película MacBook Coreana Transparente",
    "descricao": "Tecnologia premium coreana em folha grande para MacBook.",
    "subtitulo": "Película transparente em TPU com tecnologia premium coreana e folha de 380 x 230 mm, para proteger a tela do MacBook.",
    "categoria": "peliculas",
    "badge": "TECNOLOGIA COREANA",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=macbook-coreana",
    "imagem": "./imagens/produtos/macbook-coreana.webp",
    "classe": "",
    "cta": {
      "titulo": "A linha coreana na medida do MacBook.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "380 x 230 mm",
        "texto": "Folha com espessura de 0,16 mm, a maior da linha MacBook."
      },
      {
        "titulo": "Tecnologia Coreana",
        "texto": "TPU premium desenvolvido para unir proteção e transparência."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a tela dos riscos e das batidas do dia a dia."
      }
    ],
    "stats": [
      {
        "nome": "Transparência",
        "valor": 98
      },
      {
        "nome": "Nitidez da Imagem",
        "valor": 97
      },
      {
        "nome": "Fidelidade de Cores",
        "valor": 96
      },
      {
        "nome": "Qualidade do Material",
        "valor": 94
      },
      {
        "nome": "Proteção Diária",
        "valor": 90
      }
    ]
  },
  {
    "id": "macbook-privacidade",
    "nome": "Película MacBook Privacidade Fosca",
    "descricao": "Privacidade para trabalhar no MacBook em qualquer lugar.",
    "subtitulo": "Película de privacidade em TPU com acabamento fosco e folha de 360 x 220 mm, para manter o que está na tela longe dos olhares ao lado.",
    "categoria": "peliculas",
    "badge": "PRIVACIDADE",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=macbook-privacidade",
    "imagem": "./imagens/produtos/macbook-privacidade.webp",
    "classe": "",
    "cta": {
      "titulo": "Trabalhe em cafés, aeroportos e reuniões com mais privacidade.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Contra Olhares Laterais",
        "texto": "Quem está ao lado enxerga a tela escura. Quem usa o aparelho vê o conteúdo de frente."
      },
      {
        "titulo": "360 x 220 mm",
        "texto": "Folha com espessura de 0,19 mm, no tamanho das telas de MacBook."
      },
      {
        "titulo": "Acabamento Fosco",
        "texto": "Reduz reflexos e disfarça as marcas de dedo."
      },
      {
        "titulo": "Resistente a Riscos e Impactos",
        "texto": "Ajuda a proteger a tela dos riscos e das batidas do dia a dia."
      }
    ],
    "stats": [
      {
        "nome": "Privacidade",
        "valor": 91
      },
      {
        "nome": "Controle de Reflexos",
        "valor": 94
      },
      {
        "nome": "Discrição em Ambientes Públicos",
        "valor": 91
      },
      {
        "nome": "Proteção Diária",
        "valor": 91
      },
      {
        "nome": "Conforto Visual",
        "valor": 90
      }
    ]
  },
  {
    id: "maqb",
    destaque: true,
    nome: "Máquina de recorte (bloqueada)",
    descricao: "Recorte preciso com mais de 20 mil modelos.",
    subtitulo:
      "Solução prática para produção de películas sob demanda, oferecendo precisão de recorte e acesso ao catálogo homologado da Smart Shield.",
    categoria: "maquinas",
    relacionadosCategorias: ["maquinas", "acessorios"],
    badge: "ESSENCIAL",
    badgeClass: "badge-comum",
    pagina: "./individual.html?id=maqb",
    imagem: "./imagens/produtos/maq.webp",
    classe: "img-maqb",
    cta: {
      titulo:
        "Produza películas com precisão profissional e aumente a eficiência da sua operação.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Milhares de Modelos Disponíveis",
        texto:
          "Atenda uma grande variedade de aparelhos sem a necessidade de manter um estoque físico de películas prontas.",
      },
      {
        titulo: "Produção Sob Demanda",
        texto:
          "Realize cortes no momento da venda, reduzindo desperdícios e aumentando a eficiência operacional.",
      },
      {
        titulo: "Precisão Profissional",
        texto:
          "Sistema desenvolvido para proporcionar cortes consistentes e excelente acabamento em cada película.",
      },
      {
        titulo: "Operação Simplificada",
        texto:
          "Interface intuitiva que facilita o processo de recorte e agiliza o atendimento ao cliente.",
      },
      {
        titulo: "Mais Oportunidades de Venda",
        texto:
          "Amplie seu catálogo de atendimento sem aumentar significativamente seu estoque.",
      },
      {
        titulo: "Padronização de Produção",
        texto:
          "Garanta a mesma qualidade de recorte em todos os serviços realizados.",
      },
    ],
    stats: [
      {
        nome: "Precisão de Corte",
        valor: 100,
      },
      {
        nome: "Produtividade",
        valor: 98,
      },
      {
        nome: "Variedade de Modelos",
        valor: 100,
      },
      {
        nome: "Facilidade de Operação",
        valor: 95,
      },
      {
        nome: "Padronização",
        valor: 100,
      },
      {
        nome: "Velocidade de Produção",
        valor: 97,
      },
    ],
  },
  /*
    {
        nome:"Máquina de recorte (desbloqueada)",
        descricao:"Mais liberdade para operações",
        categoria:"maquinas",
        badge:"",
        pagina:"maquina.html",
        imagem:"",
        classe:""
    },

    /* acessórios
    {
        nome:"Espátula Pequena",
        descricao:"Precisão e controle para aplicações em áreas delicadas.",
        categoria:"acessorios",
        badge:"INSTALAÇÃO",
        pagina:"espp.html",
        imagem:"",
        classe:""
    },

    {
        nome:"Espátula Grande",
        descricao:"Maior cobertura e eficiência durante a instalação.",
        categoria:"acessorios",
        badge:"PROFISSIONAL",
        pagina:"espg.html", 
        imagem:"",
        classe:""
    },
    */
  {
    id: "tapapoio",
    nome: "Tapete Pequeno",
    descricao: "Fixação estável para aplicações precisas",
    subtitulo:
      "Uma superfície prática e organizada para instalações mais seguras, protegendo a bancada e facilitando o trabalho diário.",
    categoria: "acessorios",
    badge: "BANCADA",
    badgeClass: "badge-comum",
    pagina: "./individual.html?id=tapapoio",
    imagem: "./imagens/produtos/tapetep.webp",
    classe: "img-tapetep",
    cta: {
      titulo:
        "Mantenha sua bancada organizada e protegida durante cada instalação.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Proteção da Bancada",
        texto:
          "Ajuda a evitar riscos e desgastes na superfície de trabalho durante instalações e manutenções.",
      },
      {
        titulo: "Área Organizada",
        texto:
          "Oferece um espaço dedicado para apoiar aparelhos, ferramentas e materiais durante o serviço.",
      },
      {
        titulo: "Tamanho Compacto",
        texto: "Ideal para bancadas menores ou ambientes com espaço reduzido.",
      },
      {
        titulo: "Uso Profissional",
        texto:
          "Contribui para um ambiente de trabalho mais limpo, organizado e eficiente.",
      },
    ],
    stats: [
      {
        nome: "Organização",
        valor: 95,
      },
      {
        nome: "Proteção da Bancada",
        valor: 100,
      },
      {
        nome: "Praticidade",
        valor: 92,
      },
      {
        nome: "Aproveitamento de Espaço",
        valor: 85,
      },
      {
        nome: "Durabilidade",
        valor: 90,
      },
    ],
  },
  /*
    {
        nome:"Tapete Grande",
        descricao:"Área ampliada para mais conforto e produtividade no trabalho.",
        categoria:"acessorios",
        badge:"WORKSTATION",
        pagina:"tapapoio-g.html",
        imagem:"./assets/imagens/",
        classe:""
    },

    {
        nome:"Lâmina de recorte T-300",
        descricao:"Corte preciso para acabamentos limpos e profissionais.",
        categoria:"acessorios",
        badge:"PRECISÃO",
        pagina:"lamina.html",
        imagem:"./assets/imagens/",
        classe:""
    },
 */
  {
    id: "limpa250",
    destaque: true,
    nome: "Limpa Telas 250ml",
    descricao:
      "Limpeza eficiente para telas e superfícies sem deixar resíduos.",
    subtitulo:
      "Solução desenvolvida para a limpeza de telas e superfícies eletrônicas, removendo marcas e sujeiras sem comprometer o acabamento dos dispositivos.",
    categoria: "acessorios",
    badge: "LIMPEZA",
    badgeClass: "badge-comum",
    pagina: "./250ml.html",
    imagem: "./imagens/produtos/limpa250.webp",
    classe: "img-250",
    cta: {
      titulo:
        "Mantenha telas e dispositivos sempre limpos com praticidade e segurança.",
      botao: "Solicitar Informações",
    },
    features: [
      {
        titulo: "Limpeza Eficiente",
        texto:
          "Remove marcas de dedos, poeira e resíduos acumulados na superfície da tela com facilidade.",
      },
      {
        titulo: "Uso Seguro",
        texto:
          "Formulação adequada para limpeza de dispositivos eletrônicos e películas.",
      },
      {
        titulo: "Acabamento Sem Resíduos",
        texto:
          "Ajuda a manter a tela limpa e com aparência renovada após a aplicação.",
      },
      {
        titulo: "Praticidade no Dia a Dia",
        texto:
          "Embalagem compacta ideal para uso em assistências técnicas, lojas e ambientes profissionais.",
      },
    ],
    stats: [
      {
        nome: "Poder de Limpeza",
        valor: 100,
      },
      {
        nome: "Segurança para Telas",
        valor: 98,
      },
      {
        nome: "Praticidade",
        valor: 95,
      },
      {
        nome: "Rendimento",
        valor: 90,
      },
      {
        nome: "Remoção de Marcas",
        valor: 99,
      },
    ],
  },

  {
    "id": "tapete-grande",
    "nome": "Tapete Grande",
    "descricao": "Mais espaço para trabalhar com a bancada protegida.",
    "subtitulo": "Uma área ampla para apoiar aparelhos, ferramentas e películas, mantendo a bancada protegida e o atendimento organizado.",
    "categoria": "acessorios",
    "badge": "BANCADA",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=tapete-grande",
    "imagem": "./imagens/produtos/tapeteg.webp",
    "classe": "",
    "cta": {
      "titulo": "Monte uma bancada organizada e com a cara da Smart Shield.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Área Ampla",
        "texto": "Espaço para deixar o aparelho, as ferramentas e a película lado a lado durante a instalação."
      },
      {
        "titulo": "Proteção da Bancada",
        "texto": "Fica entre o serviço e a mesa, ajudando a evitar riscos e desgastes na superfície."
      },
      {
        "titulo": "Textura em Relevo",
        "texto": "Desenho em relevo na superfície, com o visual da marca."
      },
      {
        "titulo": "Apresentação Profissional",
        "texto": "Borda laranja e logo Smart Shield para valorizar o balcão da sua loja."
      }
    ],
    "stats": []
  },
  {
    "id": "flanela-sem-embalagem",
    "nome": "Flanela sem Embalagem",
    "descricao": "Limpeza suave que preserva superfícies sem riscos.",
    "subtitulo": "Flanela Smart Shield avulsa para limpar a tela antes da aplicação e finalizar o serviço.",
    "categoria": "acessorios",
    "badge": "MICROFIBRA",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=flanela-sem-embalagem",
    "imagem": "./imagens/produtos/flanela-solta.webp",
    "classe": "",
    "cta": {
      "titulo": "Tenha flanelas da marca sempre à mão na bancada.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Limpeza Suave",
        "texto": "Remove poeira e marcas de dedos da tela sem riscar a superfície."
      },
      {
        "titulo": "Antes e Depois da Aplicação",
        "texto": "Prepara a tela para receber a película e deixa o aparelho limpo na entrega."
      },
      {
        "titulo": "Prática na Bancada",
        "texto": "Vem sem embalagem, pronta para o uso no dia a dia da loja."
      },
      {
        "titulo": "Marca Smart Shield",
        "texto": "Logo aplicada na flanela, para o cliente lembrar da sua loja a cada uso."
      }
    ],
    "stats": []
  },
  {
    "id": "flanela",
    "nome": "Flanela com Embalagem",
    "descricao": "Flanela embalada, pronta para vender na loja.",
    "subtitulo": "Flanela Smart Shield em embalagem individual da marca, pronta para expor, vender ou dar de brinde.",
    "categoria": "acessorios",
    "badge": "MICROFIBRA",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=flanela",
    "imagem": "./imagens/produtos/flanela.webp",
    "classe": "",
    "cta": {
      "titulo": "Ofereça flanelas embaladas da marca na sua loja.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Limpeza Suave",
        "texto": "Remove poeira e marcas de dedos da tela sem riscar a superfície."
      },
      {
        "titulo": "Antes e Depois da Aplicação",
        "texto": "Prepara a tela para receber a película e deixa o aparelho limpo na entrega."
      },
      {
        "titulo": "Pronta para Vender",
        "texto": "Vem em embalagem laranja da Smart Shield, para expor no balcão ou dar de brinde."
      },
      {
        "titulo": "Marca Smart Shield",
        "texto": "Logo aplicada na flanela, para o cliente lembrar da sua loja a cada uso."
      }
    ],
    "stats": []
  },
  {
    "id": "espatula-pequena",
    "nome": "Espátula Pequena",
    "descricao": "Precisão e controle para aplicações em áreas delicadas.",
    "subtitulo": "Espátula compacta para assentar a película e conduzir as bolhas para fora, com controle nos cantos e em telas menores.",
    "categoria": "acessorios",
    "badge": "INSTALAÇÃO",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=espatula-pequena",
    "imagem": "./imagens/produtos/espatulap.webp",
    "classe": "",
    "cta": {
      "titulo": "Tenha mais controle em cada aplicação de película.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Tamanho Compacto",
        "texto": "Fácil de manusear em telas menores, cantos e áreas delicadas."
      },
      {
        "titulo": "Borda Macia",
        "texto": "A faixa macia na ponta desliza sobre a película durante a aplicação."
      },
      {
        "titulo": "Pegada Confortável",
        "texto": "O formato arredondado acompanha a mão e ajuda a manter a pressão uniforme."
      }
    ],
    "stats": []
  },
  {
    "id": "espatula-grande",
    "nome": "Espátula Grande",
    "descricao": "Maior cobertura e eficiência durante a instalação.",
    "subtitulo": "Espátula larga para cobrir mais área a cada passada, indicada para telas maiores e para quem aplica películas o dia todo.",
    "categoria": "acessorios",
    "badge": "PROFISSIONAL",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=espatula-grande",
    "imagem": "./imagens/produtos/espatulag.webp",
    "classe": "",
    "cta": {
      "titulo": "Aplique películas em telas maiores com mais agilidade.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Maior Cobertura",
        "texto": "A base larga alcança mais área da tela em cada passada."
      },
      {
        "titulo": "Borda Macia",
        "texto": "A faixa macia na ponta desliza sobre a película durante a aplicação."
      },
      {
        "titulo": "Pressão Uniforme",
        "texto": "O formato com apoio central ajuda a distribuir a força ao longo da espátula."
      }
    ],
    "stats": []
  },
  {
    "id": "espatula-corinthiana-15",
    "nome": "Espátula Corinthiana 15 cm",
    "descricao": "Espátula branca de 15 x 6 cm com borda preta macia.",
    "subtitulo": "Lâmina reta de 15 x 6 cm com borda preta macia, para assentar a película de ponta a ponta com movimentos firmes.",
    "categoria": "acessorios",
    "badge": "15 X 6 CM",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=espatula-corinthiana-15",
    "imagem": "./imagens/produtos/espatula15.webp",
    "classe": "",
    "cta": {
      "titulo": "Leve a corinthiana de 15 cm para a sua bancada.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "15 x 6 cm",
        "texto": "Medida versátil para o dia a dia de aplicação em celulares."
      },
      {
        "titulo": "Base Reta",
        "texto": "O contato em linha reta ajuda a conduzir as bolhas para fora da película."
      },
      {
        "titulo": "Borda Macia",
        "texto": "A faixa preta protege a película do contato direto com a lâmina."
      }
    ],
    "stats": []
  },
  {
    "id": "espatula-corinthiana-30",
    "nome": "Espátula Corinthiana 30 cm",
    "descricao": "Espátula branca de 30 x 6 cm para áreas maiores.",
    "subtitulo": "Lâmina reta de 30 x 6 cm com borda preta macia, para cobrir superfícies maiores em menos passadas.",
    "categoria": "acessorios",
    "badge": "30 X 6 CM",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=espatula-corinthiana-30",
    "imagem": "./imagens/produtos/espatula30.webp",
    "classe": "",
    "cta": {
      "titulo": "Leve a corinthiana de 30 cm para os trabalhos maiores.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "30 x 6 cm",
        "texto": "O dobro do comprimento da versão de 15 cm, para telas e superfícies maiores."
      },
      {
        "titulo": "Menos Passadas",
        "texto": "A base longa cobre mais área de uma vez e ajuda a manter o acabamento uniforme."
      },
      {
        "titulo": "Borda Macia",
        "texto": "A faixa preta protege a película do contato direto com a lâmina."
      }
    ],
    "stats": []
  },
  {
    "id": "estilete",
    "nome": "Estilete",
    "descricao": "Cortes e acabamentos precisos na bancada.",
    "subtitulo": "Estilete com lâmina de ponta fina e trava deslizante, para recortes, ajustes e acabamento no dia a dia da loja.",
    "categoria": "acessorios",
    "badge": "CORTE",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=estilete",
    "imagem": "./imagens/produtos/estilete.webp",
    "classe": "",
    "cta": {
      "titulo": "Tenha precisão também nos acabamentos feitos à mão.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Ponta Fina",
        "texto": "A lâmina em ângulo alcança detalhes e cantos com mais precisão."
      },
      {
        "titulo": "Lâmina Segmentada",
        "texto": "Quando a ponta perde o corte, é só destacar o segmento e continuar."
      },
      {
        "titulo": "Avanço Deslizante",
        "texto": "O botão lateral avança e recolhe a lâmina com o polegar."
      }
    ],
    "stats": []
  },
  {
    "id": "cura-uv",
    "nome": "Máquina de Cura UV",
    "descricao": "Cura uniforme para máxima fixação das películas UV.",
    "subtitulo": "Estufa a vácuo com luzes ultravioletas para o tratamento e a cura de películas. Trata a cola e fortalece a película.",
    "categoria": "maquinas",
    "badge": "CURA UV",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=cura-uv",
    "imagem": "./imagens/produtos/cura-uv.webp",
    "classe": "",
    "cta": {
      "titulo": "Finalize a aplicação das películas UV com mais fixação.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Estufa a Vácuo",
        "texto": "Trata a película e a cola no mesmo processo."
      },
      {
        "titulo": "Luzes Ultravioletas",
        "texto": "A cura com luz UV fortalece a película e melhora a fixação."
      },
      {
        "titulo": "Exclusiva para Películas UV",
        "texto": "Feita para trabalhar com a linha UV da Smart Shield."
      }
    ],
    "stats": []
  },
  {
    "id": "lamina-t300",
    "nome": "Lâmina de Recorte T-300",
    "descricao": "Corte preciso para acabamentos limpos e profissionais.",
    "subtitulo": "Lâmina de reposição para a máquina de recorte de películas, para manter os cortes limpos no dia a dia da loja.",
    "categoria": "acessorios",
    "badge": "PRECISÃO",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=lamina-t300",
    "imagem": "./imagens/produtos/lamina-t300.webp",
    "classe": "",
    "cta": {
      "titulo": "Mantenha a sua máquina cortando com precisão.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Corte Preciso",
        "texto": "Ajuda a manter os recortes limpos e com bom acabamento."
      },
      {
        "titulo": "Uso Exclusivo na Máquina",
        "texto": "Feita para a máquina de recorte de películas."
      },
      {
        "titulo": "Reposição Simples",
        "texto": "Tenha uma lâmina reserva para não parar o atendimento."
      }
    ],
    "stats": []
  },
  {
    "id": "lamina-ultra",
    "nome": "Lâmina de Recorte Ultra",
    "descricao": "A versão Ultra da lâmina para a máquina de recorte.",
    "subtitulo": "Lâmina Ultra para a máquina de recorte de películas, para quem corta todos os dias e busca acabamento profissional.",
    "categoria": "acessorios",
    "badge": "ULTRA",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=lamina-ultra",
    "imagem": "./imagens/produtos/lamina-ultra.webp",
    "classe": "",
    "cta": {
      "titulo": "Leve a lâmina Ultra para a sua máquina de recorte.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "Linha Ultra",
        "texto": "A versão Ultra entre as lâminas de recorte da Smart Shield."
      },
      {
        "titulo": "Uso Exclusivo na Máquina",
        "texto": "Feita para a máquina de recorte de películas."
      },
      {
        "titulo": "Acabamento Profissional",
        "texto": "Para recortes limpos em cada película."
      }
    ],
    "stats": []
  },
  {
    "id": "carregador-gan-30w",
    "nome": "Carregador Super Turbo GaN 30W",
    "descricao": "Carregamento super rápido, com saídas USB e USB-C.",
    "subtitulo": "Carregador de tomada de 30W com tecnologia GaN III, que carrega 50% da bateria em até 30 minutos.",
    "categoria": "acessorios",
    "badge": "3 ANOS DE GARANTIA",
    "badgeClass": "badge-destaque",
    "pagina": "./individual.html?id=carregador-gan-30w",
    "imagem": "./imagens/produtos/carregador-gan-30w.webp",
    "classe": "",
    "cta": {
      "titulo": "Ofereça carregamento super rápido com garantia de 3 anos.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "50% em até 30 Minutos",
        "texto": "São 30W de potência para um carregamento super rápido."
      },
      {
        "titulo": "USB e USB-C",
        "texto": "Duas saídas, para usar com cabos novos e antigos."
      },
      {
        "titulo": "GaN III Geração",
        "texto": "Tecnologia que entrega mais potência em um carregador compacto."
      },
      {
        "titulo": "Tecnologia Antichamas",
        "texto": "Mais segurança durante o carregamento."
      },
      {
        "titulo": "3 Anos de Garantia",
        "texto": "Energia garantida por 3 anos."
      },
      {
        "titulo": "Caixa com a Sua Marca",
        "texto": "Pode ser pedido em caixa personalizada com a marca da sua loja."
      }
    ],
    "stats": []
  },
  {
    "id": "cabo-tipo-c-60w-1m",
    "nome": "Cabo de Dados Tipo-C 60W 1 Metro",
    "descricao": "Carga super rápida de 60W em silicone líquido.",
    "subtitulo": "Cabo de dados de 1 metro, com Tipo-C nas duas pontas, 60W de potência e construção em silicone líquido.",
    "categoria": "acessorios",
    "badge": "1 METRO",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=cabo-tipo-c-60w-1m",
    "imagem": "./imagens/produtos/cabo-tipoc.webp",
    "classe": "",
    "cta": {
      "titulo": "Um cabo resistente para vender junto com o carregador.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "60W de Potência",
        "texto": "Carga super rápida para celulares e outros aparelhos Tipo-C."
      },
      {
        "titulo": "Silicone Líquido",
        "texto": "Cabo macio e flexível, com material resistente a chamas."
      },
      {
        "titulo": "Mais de 60 Mil Dobras",
        "texto": "Testado para aguentar o uso diário na bolsa, no carro e na mesa."
      },
      {
        "titulo": "2 Anos de Garantia",
        "texto": "Mais segurança para a sua loja e para o seu cliente."
      },
      {
        "titulo": "Caixa com a Sua Marca",
        "texto": "Pode ser pedido em caixa personalizada com a marca da sua loja."
      }
    ],
    "stats": []
  },
  {
    "id": "cabo-tipo-c-60w-2m",
    "nome": "Cabo de Dados Tipo-C 60W 2 Metros",
    "descricao": "Carga super rápida de 60W com 2 metros de alcance.",
    "subtitulo": "Cabo de dados de 2 metros, com Tipo-C nas duas pontas, 60W de potência e construção em silicone líquido.",
    "categoria": "acessorios",
    "badge": "2 METROS",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=cabo-tipo-c-60w-2m",
    "imagem": "./imagens/produtos/cabo-tipoc.webp",
    "classe": "",
    "cta": {
      "titulo": "Mais alcance para usar o aparelho enquanto carrega.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "2 Metros",
        "texto": "O dobro do alcance da versão de 1 metro, para carregar longe da tomada."
      },
      {
        "titulo": "60W de Potência",
        "texto": "Carga super rápida para celulares e outros aparelhos Tipo-C."
      },
      {
        "titulo": "Silicone Líquido",
        "texto": "Cabo macio e flexível, com material resistente a chamas."
      },
      {
        "titulo": "Mais de 60 Mil Dobras",
        "texto": "Testado para aguentar o uso diário na bolsa, no carro e na mesa."
      },
      {
        "titulo": "2 Anos de Garantia",
        "texto": "Mais segurança para a sua loja e para o seu cliente."
      },
      {
        "titulo": "Caixa com a Sua Marca",
        "texto": "Pode ser pedido em caixa personalizada com a marca da sua loja."
      }
    ],
    "stats": []
  },
  {
    "id": "cabo-iphone-tipo-c-27w",
    "nome": "Cabo de Dados iPhone/Tipo-C 27W 1 Metro",
    "descricao": "Carga super rápida de 27W para iPhone, em silicone líquido.",
    "subtitulo": "Cabo de dados de 1 metro com uma ponta Tipo-C e outra para iPhone, com 27W de potência e construção em silicone líquido.",
    "categoria": "acessorios",
    "badge": "1 METRO",
    "badgeClass": "badge-comum",
    "pagina": "./individual.html?id=cabo-iphone-tipo-c-27w",
    "imagem": "./imagens/produtos/cabo-iphone-tipoc.webp",
    "classe": "",
    "cta": {
      "titulo": "Tenha o cabo certo para quem usa iPhone.",
      "botao": "Solicitar Informações"
    },
    "features": [
      {
        "titulo": "27W de Potência",
        "texto": "Carga super rápida para iPhone com entrada Lightning."
      },
      {
        "titulo": "Silicone Líquido",
        "texto": "Cabo macio e flexível, com material resistente a chamas."
      },
      {
        "titulo": "Mais de 60 Mil Dobras",
        "texto": "Testado para aguentar o uso diário na bolsa, no carro e na mesa."
      },
      {
        "titulo": "2 Anos de Garantia",
        "texto": "Mais segurança para a sua loja e para o seu cliente."
      },
      {
        "titulo": "Caixa com a Sua Marca",
        "texto": "Pode ser pedido em caixa personalizada com a marca da sua loja."
      }
    ],
    "stats": []
  },
  /*
    {
        nome:"Pano de Limpeza",
        descricao:"Limpeza suave que preserva superfícies sem riscos.",
        categoria:"acessorios",
        badge:"MICROFIBRA",
        pagina:"flanela.html",
        imagem:"../imagens/",
        classe:""
    },

    {
        nome:"Máquina de cura UV",
        descricao:"Cura uniforme para máxima fixação das películas UV's",
        categoria:"acessorios",
        badge:"",
        pagina:"curauv.html",
        imagem:"../imagens/",
        classe:""
    },

    {
        nome:"",
        descricao:"",
        categoria:"",
        badge:"",
        pagina:"",
        imagem:"../imagens/",
        classe:""
    },
    */
];

// a mesma ordem do painel, para quando a lista reserva for usada
const ORDEM_PELICULAS = [
  "japonesa", "fortis-transparente", "cromatica", "coreana",
  "uvfosca", "uvhd", "uvprivlisa", "uvprivfosca",
  "tpu-hd", "tpu-matte", "tpu-antiblue",
  "neofosco", "neogrip-transparente", "golden", "pelicula-branca",
  "epu-privacidade-lisa", "epu-privacidade-fosca",
  "tablet-transparente", "tablet-fosca", "macbook", "macbook-coreana", "macbook-privacidade",
  "basicfosco", "basichd",
];
const posicaoReserva = ({ id }) => {
  const i = ORDEM_PELICULAS.indexOf(id);
  return i < 0 ? ORDEM_PELICULAS.length : i; // máquinas e acessórios vêm depois
};
produtos.sort((a, b) => posicaoReserva(a) - posicaoReserva(b));
