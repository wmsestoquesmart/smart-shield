// ===================================================
// Lista personalizada, com busca, no lugar do <select> padrão.
// O <select> continua no formulário (escondido) e guarda o valor.
// ===================================================
function semAcento(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function criarLista(select, textoBusca) {
  const id = select.id;
  const rotulo = select.labels[0];
  rotulo.id = rotulo.id || `${id}-rotulo`;

  const caixa = document.createElement("div");
  caixa.className = "lista";
  caixa.innerHTML = `
    <button type="button" class="lista-botao" aria-haspopup="listbox" aria-expanded="false"
      aria-labelledby="${rotulo.id} ${id}-valor"><span id="${id}-valor"></span></button>
    <div class="lista-painel" hidden>
      <input type="text" class="lista-busca" placeholder="${textoBusca}" aria-label="${textoBusca}"
        role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="${id}-opcoes"
        autocomplete="off" autocapitalize="off" spellcheck="false" />
      <ul class="lista-opcoes" id="${id}-opcoes" role="listbox" aria-labelledby="${rotulo.id}"></ul>
      <p class="lista-vazia" role="status"></p>
    </div>`;

  const botao = caixa.querySelector(".lista-botao");
  const valor = botao.firstElementChild;
  const painel = caixa.querySelector(".lista-painel");
  const busca = caixa.querySelector(".lista-busca");
  const opcoes = caixa.querySelector(".lista-opcoes");
  const vazia = caixa.querySelector(".lista-vazia");
  let ativa = -1;

  select.replaceWith(caixa);
  caixa.prepend(select);
  select.classList.add("lista-original");
  select.tabIndex = -1;
  select.addEventListener("focus", () => botao.focus()); // clique no rótulo

  function atualizarBotao() {
    valor.textContent = select.selectedOptions[0]?.textContent.trim() || "";
    botao.classList.toggle("sem-valor", !select.value);
    botao.disabled = select.disabled;
    if (select.disabled) fechar();
  }

  function marcar(indice) {
    const itens = opcoes.children;
    itens[ativa]?.classList.remove("ativa");
    ativa = Math.max(0, Math.min(indice, itens.length - 1));
    const item = itens[ativa];
    if (!item) {
      ativa = -1;
      busca.removeAttribute("aria-activedescendant");
      return;
    }
    item.classList.add("ativa");
    busca.setAttribute("aria-activedescendant", item.id);

    // rola só a lista, sem mexer na página
    const fim = item.offsetTop + item.offsetHeight;
    if (item.offsetTop < opcoes.scrollTop) opcoes.scrollTop = item.offsetTop;
    else if (fim > opcoes.scrollTop + opcoes.clientHeight)
      opcoes.scrollTop = fim - opcoes.clientHeight;
  }

  // primeiro a sigla exata, depois o que começa com o texto, depois o que contém
  function filtrar() {
    const termo = semAcento(busca.value);
    const posicao = (opcao) => {
      const nome = semAcento(opcao.textContent);
      if (!termo || semAcento(opcao.value) === termo) return 0;
      if (nome.startsWith(termo)) return 1;
      return nome.includes(termo) ? 2 : 3;
    };
    const achadas = [...select.options]
      .filter((opcao) => opcao.value)
      .map((opcao) => [posicao(opcao), opcao])
      .filter(([p]) => p < 3)
      .sort((a, b) => a[0] - b[0])
      .map(([, opcao]) => opcao);

    opcoes.replaceChildren(
      ...achadas.map((opcao, i) => {
        const item = document.createElement("li");
        item.id = `${id}-opcao-${i}`;
        item.setAttribute("role", "option");
        item.setAttribute("aria-selected", String(opcao.value === select.value));
        item.dataset.valor = opcao.value;
        item.textContent = opcao.textContent;
        return item;
      }),
    );
    opcoes.scrollTop = 0;
    ativa = -1;
    vazia.textContent = achadas.length ? "" : "Nada encontrado. Confira a escrita.";
    marcar(termo ? 0 : achadas.findIndex((opcao) => opcao.value === select.value));
  }

  function abrir(texto = "") {
    if (botao.disabled || !painel.hidden) return;
    painel.hidden = false;
    caixa.classList.add("aberta");
    botao.setAttribute("aria-expanded", "true");
    busca.value = texto;
    filtrar();

    // abre para cima quando não cabe embaixo
    const area = botao.getBoundingClientRect();
    const embaixo = window.innerHeight - area.bottom;
    caixa.classList.toggle(
      "para-cima",
      embaixo < painel.offsetHeight + 16 && area.top - 100 > embaixo,
    );

    // no toque, o teclado só aparece se a pessoa tocar na busca
    if (matchMedia("(pointer: fine)").matches || texto)
      busca.focus({ preventScroll: true });
  }

  function fechar(voltar = false) {
    if (painel.hidden) return;
    painel.hidden = true;
    caixa.classList.remove("aberta", "para-cima");
    botao.setAttribute("aria-expanded", "false");
    if (voltar) botao.focus({ preventScroll: true });
  }

  function escolher(item) {
    if (!item) return;
    const mudou = select.value !== item.dataset.valor;
    select.value = item.dataset.valor;
    atualizarBotao();
    fechar(true);
    if (mudou) select.dispatchEvent(new Event("change", { bubbles: true }));
  }

  botao.addEventListener("click", () => (painel.hidden ? abrir() : fechar()));
  busca.addEventListener("input", filtrar);
  opcoes.addEventListener("click", (e) => escolher(e.target.closest("li")));
  opcoes.addEventListener("mousemove", (e) => {
    const item = e.target.closest("li");
    if (item && !item.classList.contains("ativa"))
      marcar([...opcoes.children].indexOf(item));
  });

  caixa.addEventListener("keydown", (e) => {
    if (painel.hidden) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        abrir();
      } else if (/^\p{L}$/u.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        abrir(e.key); // digitar já começa a busca
      }
      return;
    }
    if (e.key === "ArrowDown") marcar(ativa + 1);
    else if (e.key === "ArrowUp") marcar(ativa - 1);
    else if (e.key === "PageDown") marcar(ativa + 6);
    else if (e.key === "PageUp") marcar(ativa - 6);
    else if (e.key === "Enter") escolher(opcoes.children[ativa]);
    else if (e.key === "Escape") fechar(true);
    else return;
    e.preventDefault();
  });

  document.addEventListener("pointerdown", (e) => {
    if (!caixa.contains(e.target)) fechar();
  });
  caixa.addEventListener("focusout", (e) => {
    if (e.relatedTarget && !caixa.contains(e.relatedTarget)) fechar();
  });

  // acompanha o que o resto do código faz no <select>
  select.addEventListener("change", atualizarBotao);
  select.form.addEventListener("reset", () => setTimeout(atualizarBotao));
  new MutationObserver(atualizarBotao).observe(select, {
    childList: true,
    attributes: true,
    attributeFilter: ["disabled"],
  });
  atualizarBotao();

  return caixa;
}
