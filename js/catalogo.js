// ---------- busca ----------

const simplificar = (texto) =>
  String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

// "foscas" e "fosco" viram a mesma palavra
const raiz = (palavra) =>
  palavra.length > 3 ? palavra.replace(/s$/, "").replace(/[ao]$/, "") : palavra;

const LIGACOES = new Set(["a", "o", "as", "os", "e", "de", "da", "do", "das", "dos", "com", "em", "para", "pra", "por"]);

const palavras = (texto) =>
  simplificar(texto)
    .replace(/(\d)\s+ml\b/g, "$1ml")
    .split(/[^a-z0-9]+/)
    .filter((palavra) => palavra && !LIGACOES.has(palavra))
    .map(raiz);

// outros jeitos de pedir a mesma coisa
const SINONIMOS = [
  [/pelicula/, "protetor"],
  [/privacidade/, "anti espiao antiespiao"],
  [/fosc/, "matte antirreflexo"],
  [/transparente/, "hd"],
  [/maquina de recorte/, "plotter cortadora corte"],
  [/cura uv/, "estufa lampada luz"],
  [/anti-blue/, "antiblue luz azul"],
  [/macbook/, "notebook"],
  [/tablet/, "ipad"],
  [/impressao/, "foto personalizada"],
  [/limpa telas/, "limpeza limpador spray"],
  [/flanela/, "pano"],
  [/espatula/, "rodo aplicador"],
  [/estilete/, "faca lamina"],
  [/carregador/, "fonte tomada usb"],
  [/^cabo/, "usb fio"],
  [/tipo-c/, "type usbc"],
  [/iphone/, "lightning apple"],
];

// letras de diferença entre duas palavras
function distancia(a, b) {
  let linha = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const nova = [i];
    for (let j = 1; j <= b.length; j++) {
      nova[j] = Math.min(
        linha[j] + 1,
        nova[j - 1] + 1,
        linha[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    linha = nova;
  }
  return linha[b.length];
}

const pareceNome = (termo, palavra) =>
  /^\d+$/.test(termo)
    ? parseInt(palavra, 10) === Number(termo) // "2" acha "2 m", mas não "27W"
    : palavra.startsWith(termo) || (termo.length > 3 && palavra.includes(termo));
const pareceTexto = (termo, palavra) =>
  palavra === termo || (termo.length > 3 && palavra.startsWith(termo));
const pareceErro = (termo, palavra) =>
  termo.length > 3 && distancia(termo, palavra) <= (termo.length > 7 ? 2 : 1);

function indexar(produto) {
  const tipos = tiposDe(produto)
    .filter((tipo) => !tipo.soFiltro) // "macbook" não pode trazer os tablets
    .map((tipo) => tipo.nome);
  const nome = [produto.nome, produto.badge, produto.categoria, ...tipos].join(" ");
  const extras = SINONIMOS.filter(([regra]) => regra.test(simplificar(nome)));
  return {
    nome: palavras([nome, ...extras.map(([, outros]) => outros)].join(" ")),
    texto: palavras(`${produto.descricao} ${produto.subtitulo}`),
  };
}

// procura no nome; sem nada, na descrição; sem nada, aceita erro de digitação
function buscar(itens, busca) {
  const termos = palavras(busca);
  if (!termos.length) return new Set(itens);

  const noNome = (item, termo) => item.nome.some((p) => pareceNome(termo, p));
  const noTexto = (item, termo) => item.texto.some((p) => pareceTexto(termo, p));
  const comErro = (item, termo) => item.nome.some((p) => pareceErro(termo, p));
  const tentativas = [
    noNome,
    (item, termo) => noNome(item, termo) || noTexto(item, termo),
    (item, termo) => noNome(item, termo) || comErro(item, termo),
  ];
  for (const combina of tentativas) {
    const achados = itens.filter((item) => termos.every((termo) => combina(item, termo)));
    if (achados.length) return new Set(achados);
  }
  return new Set();
}

// ---------- tipos de película: saem do nome e dos textos do produto ----------

const textoDe = (produto) =>
  simplificar(`${produto.nome} ${produto.descricao} ${produto.subtitulo}`);
const TIPOS = [
  { id: "fosca", nome: "Fosca", vale: (p) => /fosc|matte/.test(simplificar(p.nome)) },
  { id: "transparente", nome: "Transparente", vale: (p) => /transparen/.test(textoDe(p)) },
  { id: "privacidade", nome: "Privacidade", vale: (p) => /privacidade/.test(textoDe(p)) },
  { id: "traseira", nome: "Traseira", vale: (p) => /traseir/.test(textoDe(p)) },
  { id: "uv", nome: "UV", vale: (p) => /\buv\b/.test(simplificar(p.nome)) },
  { id: "tela-grande", nome: "Tablet e MacBook", soFiltro: true, vale: (p) => /tablet|macbook/.test(simplificar(p.nome)) },
];
const tiposDe = (produto) =>
  produto.categoria === "peliculas" ? TIPOS.filter((tipo) => tipo.vale(produto)) : [];

// ---------- página ----------

aoCarregar(() => {
  // parte que cria os cards
  const grid = document.querySelector(".products-grid");
  if (!grid) return;
  grid.innerHTML = produtos.map((produto) => criarCardProduto(produto)).join("");
  const cards = [...grid.querySelectorAll(".product-card")];
  revelar(cards);

  const breadcrumb = document.querySelector("#breadcrumb");
  if (breadcrumb) {
    breadcrumb.innerHTML = `
        <a href="./index.html">Início</a>
        <span>›</span>
        <span>Catálogo</span>
    `;
  }

  const itens = produtos.map((produto, i) => ({
    card: cards[i],
    categoria: produto.categoria,
    tipos: tiposDe(produto).map((tipo) => tipo.id),
    ...indexar(produto),
  }));

  const abas = [...document.querySelectorAll(".category")];
  const areaAbas = document.querySelector(".categories");
  const linha = document.querySelector(".aba-linha");
  const areaTipos = document.querySelector(".tipos");
  const campo = document.querySelector("#search-products");
  const limparBusca = document.querySelector(".busca-limpar");
  const limparTudo = document.querySelector(".filtros-limpar");
  const resumo = document.querySelector(".filtros-resumo");
  const vazio = document.querySelector(".sem-resultado");
  const verTodos = vazio.querySelector(".vazio-todos");
  const verMais = document.querySelector(".ver-mais");
  const LOTE = matchMedia("(max-width: 560px)").matches ? 8 : 12;
  // voltando da página de um produto, a lista abre do mesmo tamanho
  let limite = Math.max(LOTE, Number(history.state?.mostrar) || 0);
  let filtroAnterior = null;
  let saidas = [];
  let vez = 0;

  // o que está escolhido fica no endereço: dá para voltar e para compartilhar
  const endereco = new URLSearchParams(window.location.search);
  const pedida = endereco.get("categoria");
  let categoria = abas.some((aba) => aba.dataset.filter === pedida) ? pedida : "all";
  let tipos = new Set(
    (endereco.get("tipo") || "")
      .split(",")
      .filter((id) => TIPOS.some((tipo) => tipo.id === id)),
  );
  campo.value = endereco.get("busca") || "";
  const veioComFiltro = categoria !== "all" || tipos.size > 0 || campo.value !== "";

  function guardarEndereco() {
    const novo = new URLSearchParams(window.location.search);
    const por = (chave, valor) => (valor ? novo.set(chave, valor) : novo.delete(chave));
    por("categoria", categoria === "all" ? "" : categoria);
    por("tipo", [...tipos].join(","));
    por("busca", campo.value.trim());
    const texto = novo.toString();
    history.replaceState(
      { ...history.state, mostrar: limite },
      "",
      window.location.pathname + (texto ? `?${texto}` : "") + window.location.hash,
    );
  }

  // totais ao lado de cada categoria
  abas.forEach((aba) => aba.append(document.createElement("span")));

  const botoesTipo = TIPOS.filter((tipo) =>
    itens.some((item) => item.tipos.includes(tipo.id)),
  ).map((tipo) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "tipo";
    botao.dataset.tipo = tipo.id;
    botao.textContent = tipo.nome;
    botao.addEventListener("click", () => {
      tipos.has(tipo.id) ? tipos.delete(tipo.id) : tipos.add(tipo.id);
      atualizar();
    });
    areaTipos.append(botao);
    return botao;
  });

  const naCategoria = (item, qual = categoria) => qual === "all" || item.categoria === qual;
  const nosTipos = (item, quais = tipos) => [...quais].every((id) => item.tipos.includes(id));
  const escondido = (card) => card.style.display === "none";

  function moverLinha() {
    const ativa = abas.find((aba) => aba.dataset.filter === categoria);
    linha.style.setProperty("--x", `${ativa.offsetLeft}px`);
    linha.style.setProperty("--l", `${ativa.offsetWidth}px`);
  }

  function pintarAbas(achados) {
    abas.forEach((aba) => {
      const ativa = aba.dataset.filter === categoria;
      aba.classList.toggle("active", ativa);
      aba.setAttribute("aria-pressed", ativa);
      aba.lastElementChild.textContent = [...achados].filter((item) =>
        naCategoria(item, aba.dataset.filter),
      ).length;
    });
    moverLinha();
    limparBusca.hidden = !campo.value;
  }

  // muda a altura da área, então só roda depois de medir os cards
  function pintarResto(achados, total, mostrando) {
    botoesTipo.forEach((botao) => {
      const id = botao.dataset.tipo;
      const ligado = tipos.has(id);
      botao.setAttribute("aria-pressed", ligado);
      botao.disabled =
        !ligado &&
        ![...achados].some((item) => naCategoria(item) && nosTipos(item, [...tipos, id]));
    });
    areaTipos.hidden = botoesTipo.every((botao) => botao.disabled);

    resumo.textContent = `${total} ${total === 1 ? "produto" : "produtos"}`;
    limparTudo.hidden = categoria === "all" && !tipos.size && !campo.value.trim();

    verMais.hidden = mostrando >= total;
    verMais.querySelector("p").textContent = `Mostrando ${mostrando} de ${total} produtos`;
    vazio.hidden = total > 0;
    if (total) return;
    const busca = campo.value.trim();
    vazio.querySelector("h2").textContent = busca
      ? `Nada com “${busca}” ${achados.size ? "neste filtro." : "no catálogo."}`
      : "Nada neste filtro.";
    vazio.querySelector("p").textContent = achados.size
      ? "Mas encontramos em outra parte do catálogo."
      : "Pode ser que a gente tenha e ainda não esteja no site. Pergunte para a nossa equipe.";
    verTodos.hidden = !achados.size;
    verTodos.textContent =
      achados.size === 1 ? "Ver o produto encontrado" : `Ver os ${achados.size} encontrados`;
    const mensagem = busca
      ? `Olá! Procurei por "${busca}" no catálogo do site e não encontrei. Vocês têm?`
      : "Olá! Vim pelo catálogo do site e gostaria de ajuda para encontrar um produto.";
    vazio.querySelector(".vazio-zap").href =
      `https://wa.me/554499485216?text=${encodeURIComponent(mensagem)}`;
  }

  // quem sai some primeiro; quem fica desliza até o lugar novo
  async function atualizar({ animado = true } = {}) {
    const minha = ++vez;
    if (!naCategoria({ categoria: "peliculas" })) tipos.clear();
    // outro filtro ou outra busca: a lista recomeça curta
    const filtro = [categoria, [...tipos].sort(), campo.value.trim()].join("|");
    if (filtroAnterior !== null && filtro !== filtroAnterior) limite = LOTE;
    filtroAnterior = filtro;

    const achados = buscar(itens, campo.value);
    const doFiltro = itens.filter(
      (item) => achados.has(item) && naCategoria(item) && nosTipos(item),
    );
    // não vale um botão para mostrar só mais uma fileira
    const quantos = doFiltro.length <= limite + 4 ? doFiltro.length : limite;
    const ficam = new Set(doFiltro.slice(0, quantos).map((item) => item.card));
    pintarAbas(achados);
    guardarEndereco();

    const saindo = cards.filter((card) => !escondido(card) && !ficam.has(card));
    if (animado && saindo.length) {
      saindo.forEach((card) =>
        saidas.push(
          card.animate(
            { opacity: 0, transform: "scale(0.96)" },
            { duration: 160, easing: "ease-out", fill: "forwards" },
          ),
        ),
      );
      await new Promise((ok) => setTimeout(ok, 160));
      if (minha !== vez) return; // já veio outro filtro
    }

    const antes = new Map(
      cards
        .filter((card) => !escondido(card))
        .map((card) => [card, card.getBoundingClientRect()]),
    );
    cards.forEach((card) =>
      card
        .getAnimations()
        .filter((animacao) => animacao.id === "filtro")
        .forEach((animacao) => animacao.cancel()),
    );
    cards.forEach((card) => (card.style.display = ficam.has(card) ? "" : "none"));
    saidas.forEach((animacao) => animacao.cancel());
    saidas = [];

    const visiveis = cards.filter((card) => !escondido(card));
    pintarResto(achados, doFiltro.length, visiveis.length);
    if (!animado) return;

    visiveis.forEach((card) => {
      const de = antes.get(card);
      const para = card.getBoundingClientRect();
      const inicio = de
        ? { transform: `translate(${de.left - para.left}px, ${de.top - para.top}px)` }
        : { opacity: 0, transform: "scale(0.96)" };
      if (de && de.left === para.left && de.top === para.top) return;
      if (!de && !card.classList.contains("show")) return; // entra pelo revelar()
      card.animate([inicio, { transform: "none" }], {
        id: "filtro",
        duration: 500,
        easing: SUAVE,
      });
    });
  }

  verMais.querySelector("button").addEventListener("click", (e) => {
    const primeiroNovo = cards.filter((card) => !escondido(card)).length;
    limite += LOTE;
    atualizar();
    // pelo teclado, continua a partir do primeiro produto que apareceu
    if (e.detail === 0) {
      const novo = cards.filter((card) => !escondido(card))[primeiroNovo];
      (novo?.matches("a") ? novo : novo?.querySelector("a"))?.focus({ preventScroll: true });
    }
  });

  function irParaProdutos() {
    document.querySelector("#produtos").scrollIntoView({
      behavior: "smooth",
    });
  }

  abas.forEach((aba) =>
    aba.addEventListener("click", () => {
      categoria = aba.dataset.filter;
      // no celular, traz a categoria escolhida para dentro da tela
      areaAbas.scrollTo({
        left: aba.offsetLeft - (areaAbas.clientWidth - aba.offsetWidth) / 2,
        behavior: "smooth",
      });
      atualizar();
    }),
  );

  campo.addEventListener("input", () => atualizar());
  campo.addEventListener("keydown", (e) => {
    if (e.key === "Enter") campo.blur(); // fecha o teclado do celular
    if (e.key === "Escape" && campo.value) {
      e.preventDefault();
      campo.value = "";
      atualizar();
    }
  });
  limparBusca.addEventListener("click", () => {
    campo.value = "";
    campo.focus();
    atualizar();
  });

  limparTudo.addEventListener("click", () => {
    categoria = "all";
    tipos.clear();
    campo.value = "";
    abas[0].focus({ preventScroll: true }); // este botão some
    atualizar();
  });

  verTodos.addEventListener("click", () => {
    categoria = "all";
    tipos.clear();
    abas[0].focus({ preventScroll: true });
    atualizar();
  });

  // portas do topo: filtram e levam até os produtos
  document.querySelectorAll(".porta").forEach((porta) =>
    porta.addEventListener("click", () => {
      campo.value = "";
      tipos.clear();
      categoria = porta.dataset.filter;
      atualizar();
      irParaProdutos();
    }),
  );

  // menu do topo: aqui dentro ele filtra sem recarregar a página
  document
    .querySelectorAll('.dropdown-menu a[href^="catalogo.html"]')
    .forEach((link) =>
      link.addEventListener("click", (e) => {
        if (!cliqueComum(e)) return;
        e.preventDefault();
        campo.value = "";
        tipos.clear();
        categoria = new URL(link.href).searchParams.get("categoria") || "all";
        fecharSuspensos();
        fecharMenu();
        atualizar();
        irParaProdutos();
      }),
    );
  document.addEventListener("recomecar", () => {
    campo.value = "";
    tipos.clear();
    categoria = "all";
    limite = LOTE;
    atualizar({ animado: false });
  });

  // a linha acompanha quando a fonte carrega ou a tela muda
  const medidor = new ResizeObserver(moverLinha);
  abas.forEach((aba) => medidor.observe(aba));

  atualizar({ animado: false });

  // voltando da página do produto, a pessoa continua onde estava
  const chegada = performance.getEntriesByType("navigation")[0]?.type;
  if (veioComFiltro && chegada === "navigate") irParaProdutos();
  // os produtos chegam depois da página, então a rolagem é devolvida aqui
  const rolagem = history.state?.rolagem;
  if (chegada !== "navigate" && rolagem) scrollTo({ top: rolagem, behavior: "instant" });
  addEventListener("pagehide", () =>
    history.replaceState({ ...history.state, rolagem: Math.round(scrollY) }, ""),
  );
});
