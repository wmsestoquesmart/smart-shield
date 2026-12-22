function criarCardProduto(produto) {
  /** não pode tirar, se não quebra os cards ??? */
  const rotacao = (Math.random() * 8 - 4).toFixed(1);

  return `
        <div class="product-card"
            data-id="${esc(produto.id)}"
            data-category="${esc(produto.categoria)}"
            style="--hover-rotate:${rotacao}deg;">

            <div class="product-badge ${esc(produto.badgeClass)}">
                ${esc(produto.badge)}
            </div>

            <div class="product-image">
                <img src="${esc(produto.imagem)}"
                    class="${esc(produto.classe)}"
                    alt="${esc(produto.nome)}"
                    loading="lazy">
            </div>

            <div class="product-info">
                <h3>${esc(produto.nome)}</h3>

                <div class="description-wrapper"
                    data-full="${esc(produto.descricao)}">
                    <p>${esc(produto.descricao)}</p>
                </div>

                <a class="buy-button" href="./individual.html?id=${encodeURIComponent(produto.id)}">
                    Ver Produto
                </a>
            </div>
        </div>
    `;
}

// o card inteiro abre o produto, em qualquer página
document.addEventListener("click", (e) => {
  const card = e.target.closest?.(".product-card");
  if (!card || e.target.closest("a")) return;
  if (String(getSelection())) return; // estava selecionando o texto
  // repassa o clique ao link: Ctrl + clique continua abrindo em outra aba
  card
    .querySelector(".buy-button")
    .dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey }));
});
