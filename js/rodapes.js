// Rodapés de parceiros, catálogo, produto e privacidade (css/rodapes.css).
(function () {
  const rodape = document.querySelector(".rodape-balcao, .rodape-corte, .rodape-letreiro");
  if (!rodape) return;

  // a opção em que o mouse ou o teclado está fica acesa e troca a foto
  const opcoes = [...rodape.querySelectorAll(".balcao li")];
  const fotos = [...rodape.querySelectorAll(".balcao-fotos > div")];
  const acender = (i) => {
    opcoes.forEach((el, n) => el.classList.toggle("ativa", n === i));
    fotos.forEach((el, n) => el.classList.toggle("ativa", n === i));
  };
  opcoes.forEach((el, i) => {
    el.addEventListener("pointerenter", () => acender(i));
    el.addEventListener("focusin", () => acender(i));
  });

  // o corte: a lâmina anda pelo contorno do celular conforme a rolagem
  const corte = rodape.querySelector(".corte");
  const guia = corte?.querySelector(".corte-guia");
  const feito = corte?.querySelector(".corte-feito");
  const lamina = corte?.querySelector(".corte-lamina");
  const recortes = corte ? [...corte.querySelectorAll(".corte-camera path, .corte-camera circle")] : [];
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  let total = 0;

  function contornar() {
    const w = corte.offsetWidth;
    const h = corte.offsetHeight;
    const r = parseFloat(getComputedStyle(corte).borderTopLeftRadius);
    // começa embaixo da câmera, sobe e dá a volta no sentido do relógio
    const d = `M0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}Z`;
    guia.setAttribute("d", d);
    feito.setAttribute("d", d);
    total = feito.getTotalLength();
    feito.style.strokeDasharray = total;
  }

  function atualizar() {
    ocupado = false;
    const r = rodape.getBoundingClientRect();
    const vh = innerHeight;
    document.body.classList.toggle("rodape-aberto", r.top < Math.max(vh * 0.55, vh - r.height * 0.6));
    if (!corte) return;
    // vai até o fim da página: câmera e contorno só fecham na última rolagem
    const chegou = r.bottom <= vh + 1;
    const p = parado || chegou ? 1 : clamp((vh * 0.9 - r.top) / (r.height - vh * 0.1));
    const camera = p;
    const volta = p;
    recortes.forEach((el) => (el.style.strokeDashoffset = 1 - camera));
    feito.style.strokeDashoffset = total * (1 - volta);
    const ponta = feito.getPointAtLength(total * volta);
    lamina.setAttribute("transform", `translate(${ponta.x.toFixed(1)} ${ponta.y.toFixed(1)})`);
    lamina.style.opacity = volta > 0 && volta < 1 ? 1 : 0;
  }

  let ocupado = false;
  const pedir = () => {
    if (ocupado) return;
    ocupado = true;
    requestAnimationFrame(atualizar);
  };
  if (corte) {
    new ResizeObserver(() => {
      contornar();
      pedir();
    }).observe(corte);
    contornar();
  }
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  atualizar();
})();
