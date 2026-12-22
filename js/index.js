// parte do destaque
aoCarregar(() => {
  const grid = document.querySelector(".featured-grid");
  if (!grid) return;
  const destaques = produtos.filter((produto) => produto.destaque);

  // mesmos cards do catálogo
  grid.innerHTML = destaques.map((produto) => criarCardProduto(produto)).join("");
  revelar(grid.children);
});

// parte da distribuição das categorias
const distribuicao = document.querySelector("#distribuicao");
if (distribuicao) {
  distribuicao.addEventListener("click", () => {
    window.open("./parceiros.html");
  });
}

document.querySelectorAll(".categoria-card").forEach((card) => {
  card.addEventListener("click", () => {
    const filtro = card.dataset.filter;
    window.location.href = `./catalogo.html?categoria=${filtro}`;
  });
});
