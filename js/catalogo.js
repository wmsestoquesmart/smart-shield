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

  // pesquisa e categoria funcionam juntas
  const categoryButtons = [...document.querySelectorAll(".category")];
  const searchInput = document.querySelector("#search-products");
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  let categoria = "all";
  let saidas = [];
  let vez = 0;

  const vazio = document.createElement("p");
  vazio.className = "sem-resultado";
  vazio.setAttribute("role", "status");
  grid.after(vazio);

  const simplificar = (texto) =>
    texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  const escondido = (card) => card.style.display === "none";

  function combina(card) {
    const termo = simplificar(searchInput?.value || "");
    return (
      (categoria === "all" || card.dataset.category === categoria) &&
      simplificar(card.querySelector("h3").textContent).includes(termo)
    );
  }

  // quem sai some primeiro; quem fica desliza até o lugar novo
  async function atualizar() {
    const minha = ++vez;
    const animar = !semMovimento.matches;
    const saindo = cards.filter((card) => !escondido(card) && !combina(card));

    if (animar && saindo.length) {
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
    cards.forEach((card) => (card.style.display = combina(card) ? "" : "none"));
    saidas.forEach((animacao) => animacao.cancel());
    saidas = [];

    const visiveis = cards.filter((card) => !escondido(card));
    vazio.textContent = visiveis.length
      ? ""
      : "Nenhum produto encontrado. Tente outro nome ou categoria.";
    if (!animar) return;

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

  function filtrarProdutos(filtro) {
    categoria = filtro;
    categoryButtons.forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.filter === filtro),
    );
    atualizar();
  }

  categoryButtons.forEach((button) =>
    button.addEventListener("click", () => filtrarProdutos(button.dataset.filter)),
  );
  searchInput?.addEventListener("input", atualizar);

  // portas do topo: filtram e levam até os produtos
  document.querySelectorAll(".porta").forEach((porta) =>
    porta.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      filtrarProdutos(porta.dataset.filter);
      document.querySelector("#produtos").scrollIntoView({
        behavior: semMovimento.matches ? "instant" : "smooth",
      });
    }),
  );

  const pedida = new URLSearchParams(window.location.search).get("categoria");
  if (pedida) {
    filtrarProdutos(pedida);

    document.querySelector("#produtos").scrollIntoView({
      behavior: "smooth",
    });
  }
});
