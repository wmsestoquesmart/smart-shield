// parte do destaque
aoCarregar(() => {
  const grid = document.querySelector(".featured-grid");
  if (!grid) return;
  const destaques = produtos.filter((produto) => produto.destaque);

  // mesmos cards do catálogo
  grid.innerHTML = destaques.map((produto) => criarCardProduto(produto)).join("");
  revelar(grid.children);
});

// categorias: abre a que está com o mouse ou o teclado.
// No toque, abre a que está no meio da tela.
const categorias = [...document.querySelectorAll(".categoria")];
const abrirCategoria = (alvo) =>
  categorias.forEach((el) => el.classList.toggle("ativa", el === alvo));
categorias.forEach((el) => {
  el.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") abrirCategoria(el);
  });
  el.addEventListener("focus", () => abrirCategoria(el));
});
const noMeio = new IntersectionObserver(
  (entradas) =>
    entradas.forEach(({ isIntersecting, target }) => {
      if (isIntersecting && innerWidth <= 900) abrirCategoria(target);
    }),
  { rootMargin: "-48% 0px -48% 0px" },
);
categorias.forEach((el) => noMeio.observe(el));
