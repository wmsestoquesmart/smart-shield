// ===================================================
// Rolagem que desliza (mouse) e barra personalizada.
// No toque, o celular já faz as duas coisas sozinho.
// ===================================================
(function () {
  const raiz = document.documentElement;
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  const comMouse = matchMedia("(hover: hover) and (pointer: fine)");
  const maximo = () => raiz.scrollHeight - innerHeight;
  const limitar = (y) => Math.max(0, Math.min(y, maximo()));

  /* ---------- deslizar ---------- */
  let quadro = 0;
  let posicao = 0;
  let destino = 0;
  let anterior = 0;
  let ritmo = 130; // ms: quanto maior, mais longo o deslize

  function parar() {
    cancelAnimationFrame(quadro);
    quadro = 0;
  }

  function passo(agora) {
    // alguém rolou por outro caminho (teclado, link, barra): deixa seguir
    if (Math.abs(scrollY - posicao) > 3) return parar();

    const tempo = Math.max(0, Math.min(50, agora - anterior));
    anterior = agora;
    destino = limitar(destino);
    posicao += (destino - posicao) * (1 - Math.exp(-tempo / ritmo));
    if (Math.abs(destino - posicao) < 1) posicao = destino;
    scrollTo({ top: posicao, behavior: "instant" });

    if (posicao === destino) quadro = 0;
    else quadro = requestAnimationFrame(passo);
  }

  function deslizarAte(y, novoRitmo) {
    ritmo = novoRitmo;
    destino = limitar(y);
    if (quadro) return;
    posicao = scrollY;
    anterior = performance.now();
    quadro = requestAnimationFrame(passo);
  }

  // usado pela logo e pelo botão de voltar ao topo
  window.irParaTopo = () => {
    if (semMovimento.matches) scrollTo({ top: 0, behavior: "instant" });
    else if (comMouse.matches) deslizarAte(0, 220);
    else scrollTo({ top: 0, behavior: "smooth" });
  };

  // listas com rolagem própria continuam rolando sozinhas
  function temRolagemPropria(alvo) {
    for (let el = alvo; el && el !== document.body && el !== raiz; el = el.parentElement) {
      if (el.scrollHeight <= el.clientHeight + 1) continue;
      if (/auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
    }
    return false;
  }

  // o final da home é animado pela rolagem: ali ela desliza sempre,
  // senão a animação anda aos saltos com as animações do Windows desligadas
  function noFinalDaHome() {
    const area = document.querySelector(".passos-viva")?.getBoundingClientRect();
    return !!area && area.top < innerHeight && area.bottom > 0;
  }

  addEventListener(
    "wheel",
    (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey || !e.deltaY) return;
      if (!comMouse.matches || (semMovimento.matches && !noFinalDaHome())) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (temRolagemPropria(e.target)) return;
      e.preventDefault();
      const unidade = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
      const base = quadro ? destino : scrollY;
      deslizarAte(base + e.deltaY * unidade, 130);
    },
    { passive: false },
  );

  /* ---------- barra ---------- */
  // só entra quando o CSS conseguiu esconder a barra do navegador
  if (!comMouse.matches || getComputedStyle(raiz).scrollbarWidth !== "none") return;

  const barra = document.createElement("div");
  barra.className = "barra-rolagem";
  barra.setAttribute("aria-hidden", "true");
  const polegar = document.createElement("div");
  barra.append(polegar);
  document.body.append(barra);

  const FOLGA = 8; // distância das pontas da tela
  let altura = 0;
  let arrasto = null;
  let perto = false;
  let sumir;

  function desenhar() {
    const total = raiz.scrollHeight;
    const trilho = innerHeight - FOLGA * 2;
    barra.hidden = total <= innerHeight + 1;
    altura = Math.max(48, (trilho * innerHeight) / total);
    polegar.style.height = altura + "px";
    const andado = maximo() > 0 ? scrollY / maximo() : 0;
    polegar.style.transform = `translateY(${FOLGA + andado * (trilho - altura)}px)`;
  }

  function mostrar() {
    barra.classList.add("visivel");
    clearTimeout(sumir);
    if (!perto && arrasto === null)
      sumir = setTimeout(() => barra.classList.remove("visivel"), 900);
  }

  addEventListener("scroll", () => (desenhar(), mostrar()), { passive: true });
  addEventListener("resize", desenhar);
  new ResizeObserver(desenhar).observe(document.body);

  addEventListener(
    "pointermove",
    (e) => {
      const agora = e.clientX > innerWidth - 48;
      if (agora === perto) return;
      perto = agora;
      mostrar();
    },
    { passive: true },
  );
  raiz.addEventListener("mouseleave", () => {
    perto = false;
    mostrar();
  });

  barra.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    e.preventDefault();
    parar();
    const area = polegar.getBoundingClientRect();
    // clicou fora do polegar: leva o centro dele até o clique
    const noPolegar = e.clientY >= area.top && e.clientY <= area.bottom;
    arrasto = noPolegar ? e.clientY - area.top : altura / 2;
    barra.setPointerCapture(e.pointerId);
    barra.classList.add("arrastando");
    if (!noPolegar) arrastar(e);
  });

  function arrastar(e) {
    if (arrasto === null) return;
    const livre = innerHeight - FOLGA * 2 - altura;
    const andado = (e.clientY - arrasto - FOLGA) / livre;
    scrollTo({ top: limitar(andado * maximo()), behavior: "instant" });
  }

  function soltar() {
    arrasto = null;
    barra.classList.remove("arrastando");
    mostrar();
  }

  barra.addEventListener("pointermove", arrastar);
  barra.addEventListener("pointerup", soltar);
  barra.addEventListener("pointercancel", soltar);

  desenhar();
})();
