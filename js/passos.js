// Final da home: os passos aparecem conforme a rolagem e, no fim deles,
// a página se abre como uma folha e mostra o rodapé que estava embaixo.
// Desktop: a tela fica parada e a escada se desenha enquanto o usuário rola.
// Celular/tablet (ou tela baixa): cada passo entra quando chega na altura dos olhos.
(function () {
  const trilho = document.querySelector(".passos-trilho");
  if (!trilho) return;
  const secao = trilho.querySelector(".passos");
  const pagina = trilho.querySelector(".folha-pagina");
  const verso = trilho.querySelector(".folha-verso");
  const rodape = trilho.querySelector(".rodape");
  const itens = [...trilho.querySelectorAll(".passos-passo, .passos-chegada")];
  if (!secao || !pagina || !verso || !rodape || !itens.length) return;

  const reduzido = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduzido.matches) return; // sem movimento: tudo já aparece, um embaixo do outro

  trilho.classList.add("passos-viva");
  let falhou = false;
  const desenharFolha = window.criarFolha(pagina, verso, () => {
    falhou = true;
    medir(); // volta ao rodapé comum, depois da página
  });
  // quando cada passo começa e quanto da rolagem ele leva (fração de 0 a 1)
  const ETAPAS = [
    [0.06, 0.2],
    [0.27, 0.2],
    [0.48, 0.2],
    [0.69, 0.23],
  ];
  const clamp = (v) => Math.min(1, Math.max(0, v));
  let fixa = false; // passos desenhados com a tela parada
  let folha = false; // rodapé revelado pela folha
  let altura = 0; // da página que vira folha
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
    // em tela muito baixa o rodapé não caberia inteiro: aí ele só vem depois
    folha = !!desenharFolha && !falhou && rodape.offsetHeight <= vh;
    fixa = folha && innerWidth >= 1000 && secao.offsetHeight + 120 <= vh;
    if (fixa) {
      const topo = Math.max(90, Math.round((vh - secao.offsetHeight) / 2));
      trilho.style.setProperty("--topo", topo + "px");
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
    }
    atualizar();
  }

  // quanto a tela já rolou desde que a página parou
  const andado = () => innerHeight - altura - trilho.getBoundingClientRect().top;

  function atualizar() {
    ocupado = false;
    const y = folha ? andado() : 0;
    if (fixa) {
      const p = clamp(y / trechoPassos);
      itens.forEach((el, i) => {
        const [ini, dur] = ETAPAS[i] || [0, 1];
        el.style.setProperty("--e", clamp((p - ini) / dur).toFixed(3));
      });
    } else {
      const vh = innerHeight;
      itens.forEach((el) => {
        const t = el.getBoundingClientRect().top;
        el.style.setProperty("--e", clamp((vh * 0.94 - t) / (vh * 0.26)).toFixed(3));
      });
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
