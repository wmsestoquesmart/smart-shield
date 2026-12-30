// Final da home: os passos aparecem conforme a rolagem e, no fim deles,
// a página se abre como uma folha e mostra o rodapé que estava embaixo.
// Desktop: a tela fica parada e a escada se desenha enquanto o usuário rola.
// Celular/tablet: a linha desce se desenhando com a rolagem e cada passo
// surge quando ela chega nele.
(function () {
  const trilho = document.querySelector(".passos-trilho");
  if (!trilho) return;
  const secao = trilho.querySelector(".passos");
  const pagina = trilho.querySelector(".folha-pagina");
  const verso = trilho.querySelector(".folha-verso");
  const rodape = trilho.querySelector(".rodape");
  const itens = [...trilho.querySelectorAll(".passos-passo, .passos-chegada")];
  if (!secao || !pagina || !verso || !rodape || !itens.length) return;

  // roda mesmo com as animações do Windows desligadas (pedido da Smart Shield):
  // quem comanda o movimento é a própria rolagem
  trilho.classList.add("passos-viva");
  let falhou = false;
  const desenharFolha = window.criarFolha(pagina, verso, () => {
    falhou = true;
    medir(); // volta ao rodapé comum, depois da página
  });
  // celular: a mesma linha, descendo pela esquerda dos passos
  let coluna = null;
  function desenharColuna() {
    itens.forEach((el) => el.style.setProperty("--e", 1)); // mede tudo no lugar final
    const area = secao.getBoundingClientRect();
    const caixas = itens.map((el) => el.getBoundingClientRect());
    const m = Math.max(2, nitido(4)) / 2;
    const x = caixas.slice(0, 3).map((c) => nitido(c.left) - area.left + m);
    const y = caixas.map((c) => nitido(c.top - area.top));
    const direita = caixas[0].right - area.left;
    const raio = parseFloat(getComputedStyle(secao).getPropertyValue("--r"));
    const fim = y[3] + 2; // entra um pouco embaixo do bloco laranja

    let ida = `M${x[0] - m} ${y[0]}`;
    let volta = "";
    let chao = `M${x[0]} ${y[0]}`;
    for (const i of [1, 2]) {
      const [de, para, b] = [x[i - 1], x[i], y[i] - m];
      const r = Math.min(raio, (para - de) / 2);
      const [fora, dentro] = [r + m, r - m];
      ida +=
        `V${b - r}A${fora} ${fora} 0 0 0 ${de + r} ${b + m}` +
        `H${para - r}A${dentro} ${dentro} 0 0 1 ${para - m} ${b + r}`;
      volta =
        `V${b + r}A${fora} ${fora} 0 0 0 ${para - r} ${b - m}` +
        `H${de + r}A${dentro} ${dentro} 0 0 1 ${de + m} ${b - r}` + volta;
      chao += `V${b - r}A${r} ${r} 0 0 0 ${de + r} ${b}H${para - r}A${r} ${r} 0 0 1 ${para} ${b + r}`;
    }
    ida += `V${y[3] - raio}A${raio} ${raio} 0 0 1 ${x[2] - m - raio} ${y[3]}V${fim}H${x[2] + m}`;
    chao += `V${fim}H${direita}V${y[0] + raio}A${raio} ${raio} 0 0 0 ${direita - raio} ${y[0]}Z`;

    linha.setAttribute("viewBox", `0 0 ${area.width} ${area.height}`);
    linha.children[0].setAttribute("d", chao);
    linha.children[1].setAttribute("d", `${ida}${volta}V${y[0]}Z`);

    // a ponta da linha anda numa altura fixa da tela, e o bloco final
    // precisa terminar de abrir antes de a página parar e virar folha
    const vh = alturaMedida;
    const bloco = caixas[3].height + pagina.getBoundingClientRect().bottom - caixas[3].bottom;
    const ponta = Math.min(vh * 0.92, Math.max(vh * 0.7, vh + 160 - bloco));
    const abrir = Math.max(80, Math.min(vh * 0.3, (ponta + bloco - vh) * 0.85));
    coluna = { y, altura: area.height, fim, ponta, abrir };
  }

  function atualizarColuna() {
    const { y, altura: total, fim, ponta, abrir } = coluna;
    const ate = ponta - secao.getBoundingClientRect().top;
    itens.forEach((el, i) => {
      const trecho = i < 3 ? y[i + 1] - y[i] : abrir;
      el.style.setProperty("--e", clamp((ate - y[i]) / trecho).toFixed(3));
    });
    linha.style.clipPath = `inset(0 0 ${(total - Math.max(0, Math.min(ate, fim))).toFixed(1)}px 0)`;
  }

  // quando cada passo começa e quanto da rolagem ele leva (fração de 0 a 1)
  const ETAPAS = [
    [0.06, 0.2],
    [0.27, 0.2],
    [0.48, 0.2],
    [0.69, 0.23],
  ];
  const clamp = (v) => Math.min(1, Math.max(0, v));

  // chão e linha da escada num desenho só, sem emendas
  const linha = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  linha.setAttribute("class", "passos-linha");
  linha.setAttribute("aria-hidden", "true");
  linha.setAttribute("preserveAspectRatio", "none");
  linha.innerHTML = '<path fill="#111"/><path fill="#ff4e00"/>';
  secao.prepend(linha);
  let beiras = []; // onde cada passo começa, em % da largura

  const nitido = (v) => Math.round(v * devicePixelRatio) / devicePixelRatio;

  function desenharLinha(escala) {
    const area = secao.getBoundingClientRect();
    const caixas = itens.map((el) => el.getBoundingClientRect());
    const x = caixas.map((c) => nitido(c.left) - area.left);
    const grossura = Math.max(2 / devicePixelRatio, nitido(4 * escala));
    const y = caixas.slice(0, 3).map((c) => nitido(c.top - area.top) + grossura / 2);
    const base = caixas[0].bottom - area.top;
    const raio = nitido(30 * escala);
    const fim = x[3] + 2; // entra um pouco embaixo do bloco laranja

    const m = grossura / 2;
    // contorno da linha: ida por cima (com o canto do bloco) e volta por baixo
    let ida = `M${x[0]} ${y[0] - m}`;
    let volta = "";
    let chao = `M${x[0]} ${y[0]}`;
    for (const i of [1, 2]) {
      const [de, para] = [y[i - 1], y[i]];
      const r = Math.min(raio, (de - para) / 2); // as duas curvas cabem no degrau
      const [fora, dentro] = [r + m, r - m];
      ida +=
        `H${x[i] - r}A${dentro} ${dentro} 0 0 0 ${x[i] - m} ${de - r}` +
        `V${para + r}A${fora} ${fora} 0 0 1 ${x[i] + r} ${para - m}`;
      volta =
        `H${x[i] + r}A${dentro} ${dentro} 0 0 0 ${x[i] + m} ${para + r}` +
        `V${de - r}A${fora} ${fora} 0 0 1 ${x[i] - r} ${de + m}` + volta;
      chao += `H${x[i] - r}A${r} ${r} 0 0 0 ${x[i]} ${de - r}V${para + r}A${r} ${r} 0 0 1 ${x[i] + r} ${para}`;
    }
    const topo3 = y[2] - m;
    ida += `H${x[3] - raio}A${raio} ${raio} 0 0 0 ${x[3]} ${topo3 - raio}H${fim}V${y[2] + m}`;
    chao += `H${fim}V${base}H${x[0] + raio}A${raio} ${raio} 0 0 1 ${x[0]} ${base - raio}Z`;

    linha.setAttribute("viewBox", `0 0 ${area.width} ${area.height}`);
    linha.children[0].setAttribute("d", chao);
    linha.children[1].setAttribute("d", `${ida}${volta}H${x[0]}Z`);
    beiras = [...x, fim].map((v) => (v / area.width) * 100);
  }
  let larga = false; // escada de computador, com a linha em um traço só
  let fixa = false; // passos desenhados com a tela parada
  let folha = false; // rodapé revelado pela folha
  let altura = 0; // da página que vira folha
  let topo = 0; // onde a escada para na tela
  let trechoPassos = 0;
  let trechoFolha = 1;
  let ocupado = false;
  let larguraMedida = 0;
  let alturaMedida = 0;

  function medir() {
    const vh = innerHeight;
    larguraMedida = innerWidth;
    alturaMedida = vh;
    trilho.classList.remove("passos-fixa", "folha-viva");
    secao.style.zoom = "";
    pagina.style.height = "";
    larga = innerWidth >= 1000;
    trilho.classList.toggle("passos-escada", larga);
    // em tela muito baixa o rodapé não caberia inteiro: aí ele só vem depois
    folha = !!desenharFolha && !falhou && rodape.offsetHeight <= vh;
    // a escada se desenha mesmo sem a folha (computador sem placa de vídeo);
    // em tela baixa (notebook) ela encolhe o necessário para caber inteira
    const natural = secao.offsetHeight;
    const escala = Math.min(1, Math.floor(((vh - (vh < 640 ? 100 : 120)) / natural) * 1000) / 1000);
    fixa = larga && (escala === 1 || (escala >= 0.64 && CSS.supports("zoom", "0.8")));
    if (fixa) {
      topo = Math.max(vh < 640 ? 84 : 90, Math.round((vh - natural * escala) / 2));
      topo = Math.round(topo * devicePixelRatio) / devicePixelRatio;
      if (escala < 1) secao.style.zoom = escala;
      // o zoom também encolhe a margem: por isso a divisão
      trilho.style.setProperty("--topo", topo / escala + "px");
    }
    trilho.classList.toggle("folha-viva", folha);
    trilho.classList.toggle("passos-fixa", fixa);

    if (folha) {
      altura = fixa ? vh : pagina.offsetHeight;
      trechoPassos = fixa ? Math.round(vh * 1.7) : 0;
      trechoFolha = Math.round(vh * (fixa ? 1.5 : 1.15));
      trilho.style.setProperty("--altura", altura + "px");
      trilho.style.height = altura + trechoPassos + trechoFolha + "px";
    } else {
      trilho.style.height = "";
      desenharFolha?.(0, 0);
      if (fixa) {
        trechoPassos = Math.round(vh * 1.7);
        pagina.style.height = Math.round(natural * escala) + trechoPassos + "px";
      }
    }
    if (larga) desenharLinha(fixa ? escala : 1);
    else desenharColuna();
    atualizar();
  }

  // quanto a tela já rolou desde que a página parou
  const andado = () => innerHeight - altura - trilho.getBoundingClientRect().top;

  function atualizar() {
    ocupado = false;
    const y = folha ? andado() : topo - trilho.getBoundingClientRect().top;
    if (larga) {
      // em janela baixa demais para parar a tela, a escada se desenha ao passar por ela
      const vh = innerHeight;
      const p = fixa
        ? clamp(y / trechoPassos)
        : clamp((vh - itens[2].getBoundingClientRect().top) / (vh * 0.75));
      let ate = beiras[0];
      itens.forEach((el, i) => {
        const [ini, dur] = ETAPAS[i] || [0, 1];
        const e = clamp((p - ini) / dur);
        el.style.setProperty("--e", e.toFixed(3));
        if (i < 3) ate += (beiras[i + 1] - beiras[i]) * e;
        else if (e > 0) ate = beiras[4];
      });
      linha.style.clipPath = `inset(0 ${(100 - ate).toFixed(3)}% 0 0)`;
    } else {
      atualizarColuna();
    }
    if (folha) {
      // termina um pouco antes do fim, para o rodapé já estar inteiro ao parar
      const p = clamp((y - trechoPassos) / (trechoFolha * 0.96));
      desenharFolha(p, altura);
      document.body.classList.toggle("rodape-aberto", p > 0.12);
    } else {
      const chegou = rodape.getBoundingClientRect().top < innerHeight * 0.6;
      document.body.classList.toggle("rodape-aberto", chegou);
    }
  }

  function pedir() {
    if (!ocupado) {
      ocupado = true;
      requestAnimationFrame(atualizar);
    }
  }

  // teclado: leva até a parte da rolagem em que o link focado aparece
  trilho.addEventListener("focusin", (e) => {
    if (!folha || !e.target.matches(":focus-visible")) return;
    const y = andado();
    if (rodape.contains(e.target)) {
      if (y < trechoPassos + trechoFolha * 0.96)
        scrollBy({ top: trechoPassos + trechoFolha - y, behavior: "instant" });
    } else if (y > trechoPassos) {
      scrollBy({ top: trechoPassos - y, behavior: "instant" });
    }
  });

  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", () => {
    // no celular a barra de endereço some e volta: não é outra tela
    const soBarra =
      innerWidth === larguraMedida &&
      Math.abs(innerHeight - alturaMedida) < 130 &&
      matchMedia("(pointer: coarse)").matches;
    if (soBarra) pedir();
    else medir();
  });
  addEventListener("load", medir);
  document.fonts?.ready.then(medir);
  medir();
})();
