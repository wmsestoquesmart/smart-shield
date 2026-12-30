aoCarregar(() => {
  // identificar o html pelo id
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id");
  const produto = produtos.find((p) => String(p.id) === id);
  window.produtoAtual = produto;

  // produto não encontrado: mostra aviso e para por aqui
  if (!produto) {
    console.error("Produto não encontrado");
    const container = document.querySelector("#produto-container");
    if (container) {
      container.innerHTML = `
            <section class="produto-nao-encontrado">
                <h1>Produto não encontrado</h1>
                <p>O produto que você procura não existe ou foi removido.</p>
                <a href="./catalogo.html" class="btn primary">Ver Catálogo</a>
            </section>
        `;
    }
    document.title = "Produto não encontrado | Smart Shield";
    const foraDoGoogle = document.createElement("meta");
    foraDoGoogle.name = "robots";
    foraDoGoogle.content = "noindex";
    document.head.append(foraDoGoogle);
    return;
  }

  criarBreadcrumb();

  // aquela parte de clicar na disponibilidade/soliciar orçamento
  document.title = `${produto.nome} | Smart Shield`;
  apresentarAoGoogle(produto);
  const mensagem = encodeURIComponent(
    `Olá! Vim pelo site da Smart Shield e gostaria de mais informações sobre ${produto.nome}.`,
  );
  const whatsappLink = `https://wa.me/554499485216?text=${mensagem}`;
  document
    .querySelectorAll(".letreiro-zap")
    .forEach((link) => (link.href = whatsappLink));

  const selo = String(produto.badge || "").trim();

  // estrutura do html individual
  const container = document.querySelector("#produto-container");
  container.innerHTML = `

<section class="produto-topo">
    <div class="produto-palco">
        <img src="${esc(produto.imagem)}" alt="${esc(produto.nome)}">
    </div>
    <div class="produto-texto">
        <span class="produto-selo ${esc(produto.badgeClass)}">${esc(selo.charAt(0).toUpperCase() + selo.slice(1).toLowerCase())}</span>
        <h1>${nomeNaTela(produto.nome)}</h1>
        <p>${esc(produto.subtitulo)}</p>
        <a class="produto-botao" href="${whatsappLink}" target="_blank" rel="noopener">Ver disponibilidade</a>
    </div>
</section>

<section class="diferenciais">
    <h2>Diferenciais</h2>
    <ul role="list">
        ${produto.features
          .map(
            (feature) => `
            <li class="diferencial">
                <h3>${esc(feature.titulo)}</h3>
                <p>${esc(feature.texto)}</p>
            </li>
        `,
          )
          .join("")}
    </ul>
</section>

<section class="desempenho"${produto.stats.length ? "" : " hidden"}>
    <h2>Estatísticas visuais</h2>
    <!-- a lâmina corta cada linha até o valor -->
    <ul role="list">
        ${produto.stats
          .map((stat) => {
            const valor = Math.min(100, Math.max(0, Number(stat.valor) || 0));
            return `
            <li class="corte-linha-item" data-valor="${valor}" style="--v: ${valor}">
                <span>${esc(stat.nome)}</span>
                <div class="corte-trilho" aria-hidden="true">
                    <i></i>
                    <svg viewBox="-17 -70 34 70"><path d="M0 0-10-26H10Z" /><rect x="-17" y="-70" width="34" height="45" rx="6" /><rect x="-17" y="-56" width="34" height="6" /></svg>
                </div>
                <b>${valor}%</b>
            </li>
        `;
          })
          .join("")}
    </ul>
    ${produto.categoria === "peliculas" ? '<p class="desempenho-nota">Comparativo entre as películas da Smart Shield, segundo a nossa avaliação.</p>' : ""}
</section>

<section class="chamada chamada-${esc(produto.categoria)}">
    <div>
        <h2>${esc(produto.cta.titulo)}</h2>
        <a class="produto-botao" href="${whatsappLink}" target="_blank" rel="noopener">${esc(produto.cta.botao)}</a>
    </div>
    <img src="${esc(produto.imagem)}" alt="" loading="lazy">
</section>

<section class="related-products">
    <h2>Você também pode gostar</h2>
    <div class="related-grid"></div>
</section>


<a href='${whatsappLink}' class="whatsapp-float" target="_blank">
    <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor">
        <path d="M16 .4C7.4.4.4 7.3.4 15.9c0 2.8.7 5.5 2.1 7.9L0 32l8.4-2.2c2.3 1.3 4.9 2 7.6 2 8.6 0 15.6-6.9 15.6-15.5S24.6.4 16 .4zm8.9 22.2c-.4 1-2.2 2-3.1 2.1-.8.1-1.8.2-5.9-1.4-5.2-2.1-8.5-7.2-8.8-7.5-.3-.4-2.1-2.8-2.1-5.3s1.3-3.8 1.8-4.4c.5-.5 1-.7 1.3-.7h1c.3 0 .8-.1 1.2.8.4.9 1.4 3.3 1.5 3.6.1.3.2.7 0 1.1-.2.4-.3.7-.6 1-.3.3-.6.7-.8.9-.3.3-.5.7-.2 1.2.3.5 1.3 2.1 2.9 3.4 2 1.8 3.6 2.4 4.2 2.7.5.2.9.2 1.2-.2.4-.4 1.5-1.8 1.9-2.4.4-.6.8-.5 1.3-.3.5.2 3.3 1.5 3.9 1.8.5.3.9.4 1 .6.1.2.1 1.2-.3 2.2z"/>
    </svg>
    <p>Fale Conosco</p>
</a>
`;

  revelar(container.querySelectorAll(".produto-palco, .produto-texto"));
  revelar(container.querySelectorAll(".diferencial"));

  // estatísticas: linha, lâmina e número andam juntos quando aparecem
  const linhas = [...container.querySelectorAll(".corte-linha-item")];
  const mostrar = (linha, valor) => {
    linha.style.setProperty("--v", valor.toFixed(2));
    linha.querySelector("b").textContent = `${Math.round(valor)}%`;
  };
  linhas.forEach((linha) => mostrar(linha, 0));
  const aoAparecer = new IntersectionObserver(
    (entradas) =>
      entradas.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        aoAparecer.unobserve(target);
        const final = Number(target.dataset.valor);
        const inicio = performance.now();
        const andar = (agora) => {
          const t = Math.min(1, Math.max(0, (agora - inicio) / 1600));
          mostrar(target, final * (1 - (1 - t) ** 3));
          if (t < 1) requestAnimationFrame(andar);
        };
        requestAnimationFrame(andar);
      }),
    { threshold: 0.6 },
  );
  linhas.forEach((linha) => aoAparecer.observe(linha));

  // identificar os produtos relacionados
  const categoriasRelacionadas = produto.relacionadosCategorias || [
    produto.categoria,
  ];
  const relacionados = produtos
    .filter(
      (p) =>
        categoriasRelacionadas.includes(p.categoria) && p.id !== produto.id,
    )
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);
  const relatedGrid = document.querySelector(".related-grid");
  relacionados.forEach((produto) => {
    relatedGrid.innerHTML += criarCardProduto(produto);
  });
  revelar(relatedGrid.children);
});

// cada produto com a sua descrição, o seu endereço e o caminho até ele
function apresentarAoGoogle(produto) {
  const site = "https://www.smartshield.com.br/";
  const endereco = `${site}individual.html?id=${encodeURIComponent(produto.id)}`;
  const descricao = produto.subtitulo || produto.descricao;
  if (descricao) document.querySelector('meta[name="description"]').content = descricao;

  const oficial = document.createElement("link");
  oficial.rel = "canonical";
  oficial.href = endereco;

  const caminho = document.createElement("script");
  caminho.type = "application/ld+json";
  caminho.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ["Início", site],
      ["Catálogo", `${site}catalogo.html`],
      [produto.nome, endereco],
    ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  });
  document.head.append(oficial, caminho);
}
