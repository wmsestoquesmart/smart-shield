// card de produto: usado no início, no catálogo e nos relacionados
// "Tipo-C" e "T-300" não quebram no meio da linha
const nomeNaTela = (nome) =>
  esc(nome).replace(/\S*-[A-Z0-9]{1,3}\b/g, '<span style="white-space: nowrap">$&</span>');

function criarCardProduto(produto) {
  const link = `./individual.html?id=${encodeURIComponent(produto.id)}`;
  const selo = String(produto.badge || "").trim();

  return `
        <article class="product-card"
            data-id="${esc(produto.id)}"
            data-category="${esc(produto.categoria)}">

            <div class="product-image">
                <img src="${esc(produto.imagem)}"
                    alt="${esc(produto.nome)}"
                    loading="lazy">
            </div>

            <div class="product-info">
                <div class="product-texto">
                    <span class="product-badge ${esc(produto.badgeClass)}">${esc(selo.charAt(0).toUpperCase() + selo.slice(1).toLowerCase())}</span>
                    <h3>${nomeNaTela(produto.nome)}</h3>
                    <p>${esc(produto.descricao)}</p>
                </div>

                <!-- este link cobre o card inteiro (css/cards.css) -->
                <a class="buy-button" href="${link}" aria-label="Ver ${esc(produto.nome)}">
                    <svg viewBox="0 0 30 16" aria-hidden="true"><path d="M0 8h28M21 1l7 7-7 7" /></svg>
                </a>
            </div>
        </article>
    `;
}
