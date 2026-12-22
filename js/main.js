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

// menu mobile
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("header nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("open");
    nav.classList.toggle("open");
    const aberto = nav.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", aberto);
  });

  // fecha o menu ao clicar num link comum (não nos que abrem submenu)
  document.querySelectorAll(".menu > li > a").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth > 860) return;
      if (link.getAttribute("href") === "#") return;
      nav.classList.remove("open");
      menuToggle.classList.remove("open");
    });
  });

  // no mobile, o link "Contato" (href="#") não leva a lugar nenhum,
  // então o toque nele abre/fecha o submenu em vez de navegar
  document.querySelectorAll(".dropdown > a").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth > 860) return;
      if (link.getAttribute("href") !== "#") return;
      e.preventDefault();
      link.closest(".dropdown").classList.toggle("open");
    });
  });
}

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
    nav?.classList.remove("open");
    menuToggle?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    irParaTopo();
  };
  logoHeader.addEventListener("click", subir);
  logoHeader.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    subir();
  });
}
