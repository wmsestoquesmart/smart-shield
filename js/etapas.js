// "Como funciona?" (parceiros): a lâmina desce cortando a linha conforme a
// rolagem, e cada etapa acende quando ela passa.
(function () {
  const caixa = document.querySelector(".etapas");
  if (!caixa) return;
  const etapas = [...caixa.querySelectorAll(".etapa")];
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ocupado = false;

  function atualizar() {
    ocupado = false;
    const r = caixa.getBoundingClientRect();
    const p = parado ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.66 - r.top) / r.height));
    caixa.style.setProperty("--p", p.toFixed(4));
    caixa.classList.toggle("cortando", p > 0 && p < 1);
    etapas.forEach((el) => el.classList.toggle("feita", p > 0 && p * r.height >= el.offsetTop + 40));
  }

  function pedir() {
    if (ocupado) return;
    ocupado = true;
    requestAnimationFrame(atualizar);
  }

  caixa.classList.add("viva");
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  atualizar();
})();
