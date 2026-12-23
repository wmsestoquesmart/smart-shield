// voltar pro topo
const backToTop = document.querySelector("#backToTop");
if (backToTop) {
  backToTop.addEventListener("click", (e) => {
    e.preventDefault();
    irParaTopo();
  });
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });
}

// ---------- menu do topo ----------
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("header nav");
const telaMenor = matchMedia("(max-width: 860px)");

function fecharMenu() {
  nav?.classList.remove("open");
  menuToggle?.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}

menuToggle?.addEventListener("click", () => {
  const aberto = nav.classList.toggle("open");
  menuToggle.classList.toggle("open", aberto);
  menuToggle.setAttribute("aria-expanded", aberto);
});

// clique normal, e não "abrir em outra aba"
const cliqueComum = (e) =>
  !e.defaultPrevented && !e.button && !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey);

// Catálogo e Contato: só um aberto por vez, sempre pela classe "open"
const suspensos = [...document.querySelectorAll(".dropdown")];
let esperaSuspenso = 0;
let ultimoPonteiro = "";

function abrirSuspenso(qual) {
  clearTimeout(esperaSuspenso);
  suspensos.forEach((item) => {
    const aberto = item === qual;
    item.classList.toggle("open", aberto);
    item.firstElementChild.setAttribute("aria-expanded", aberto);
  });
}
const fecharSuspensos = () => abrirSuspenso(null);

suspensos.forEach((item) => {
  const link = item.firstElementChild;
  link.setAttribute("aria-expanded", "false");

  // mouse: abre ao passar; ao sair, uma folga curta evita piscar
  item.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse" && !telaMenor.matches) abrirSuspenso(item);
  });
  item.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse" || telaMenor.matches) return;
    clearTimeout(esperaSuspenso);
    esperaSuspenso = setTimeout(fecharSuspensos, 140);
  });

  // teclado: abre ao chegar com Tab; o clique do mouse não prende o menu aberto
  item.addEventListener("focusin", (e) => {
    if (!telaMenor.matches && e.target.matches(":focus-visible")) abrirSuspenso(item);
  });
  item.addEventListener("focusout", (e) => {
    if (!telaMenor.matches && e.relatedTarget && !item.contains(e.relatedTarget)) fecharSuspensos();
  });

  // Contato não leva a lugar nenhum: com o mouse, o clique não faz nada;
  // no toque e no teclado, abre e fecha
  if (link.getAttribute("href") !== "#") return;
  link.setAttribute("role", "button");
  link.addEventListener("click", (e) => {
    e.preventDefault();
    if (e.detail && ultimoPonteiro === "mouse" && !telaMenor.matches) return;
    abrirSuspenso(item.classList.contains("open") ? null : item);
  });
});

document.addEventListener("pointerdown", (e) => {
  ultimoPonteiro = e.pointerType;
  if (!telaMenor.matches && !e.target.closest(".dropdown")) fecharSuspensos();
});
document.addEventListener("keydown", (e) => {
  const aberto = document.querySelector(".dropdown.open");
  if (e.key !== "Escape" || !aberto) return;
  if (aberto.contains(document.activeElement)) aberto.firstElementChild.focus();
  fecharSuspensos();
});
telaMenor.addEventListener("change", fecharSuspensos);

// ao voltar pelo navegador, a página não reaparece com o menu aberto
addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  fecharSuspensos();
  fecharMenu();
});

// link da página em que a pessoa já está: sobe deslizando, sem recarregar
const paginaDe = (endereco) =>
  endereco.pathname.replace(/\/index(\.html)?$/, "/").replace(/\.html$/, "");

document.querySelectorAll('.menu > li > a:not([href="#"])').forEach((link) =>
  link.addEventListener("click", (e) => {
    if (!cliqueComum(e)) return;
    fecharMenu();
    if (paginaDe(new URL(link.href)) !== paginaDe(location)) return;
    e.preventDefault();
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    document.dispatchEvent(new Event("recomecar")); // o catálogo tira os filtros
    irParaTopo();
  }),
);

// entrada suave: cada elemento aparece uma vez só
const SUAVE = "cubic-bezier(0.22, 1, 0.36, 1)";
const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      observador.unobserve(target);
      target.classList.add("show");
      if (menosMovimento.matches) return;
      const deLado = target.classList.contains("revealX");
      target.animate(
        [
          { opacity: 0, transform: deLado ? "translateX(-28px)" : "translateY(28px)" },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: 900,
          delay: Number(target.dataset.delay) || 0,
          easing: SUAVE,
          fill: "backwards",
        },
      );
    });
  },
  { threshold: 0.12 },
);
document
  .querySelectorAll(".reveal, .revealX")
  .forEach((elemento) => observador.observe(elemento));

// para o que é criado depois, como os cards: um entra logo após o outro
function revelar(elementos) {
  [...elementos].forEach((elemento, i) => {
    elemento.dataset.delay = (i % 4) * 80;
    elemento.classList.add("reveal");
    observador.observe(elemento);
  });
}

// footer
const anoFooter = document.querySelector("#footer-year");
if (anoFooter) anoFooter.textContent = new Date().getFullYear();

// logo do menu: volta ao topo da página em que a pessoa está
const logoHeader = document.querySelector("#logo");
if (logoHeader) {
  logoHeader.setAttribute("role", "button");
  logoHeader.setAttribute("aria-label", "Smart Shield, voltar ao topo");
  logoHeader.tabIndex = 0;
  const subir = () => {
    fecharMenu();
    irParaTopo();
  };
  logoHeader.addEventListener("click", subir);
  logoHeader.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    subir();
  });
}
