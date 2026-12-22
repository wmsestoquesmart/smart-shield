// Cadastro de parceiro: a lâmina corta o contorno do cartão conforme a pessoa
// preenche. São cinco partes: nome, contato, estado, cidade e o que precisa.
(function () {
  const form = document.querySelector("#formParceiro");
  const guia = form?.querySelector(".form-corte-guia");
  const feito = form?.querySelector(".form-corte-feito");
  const lamina = form?.querySelector(".form-corte-lamina");
  if (!guia || !feito || !lamina) return;

  const PARTES = ["nome", "contato", "estado", "cidade", "interesse"];
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let total = 0;
  let atual = 0;
  let destino = 0;
  let quadro = 0;

  function contornar() {
    const w = form.offsetWidth;
    const h = form.offsetHeight;
    const r = parseFloat(getComputedStyle(form).borderTopLeftRadius);
    const d = `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
    guia.setAttribute("d", d);
    feito.setAttribute("d", d);
    total = feito.getTotalLength();
    feito.style.strokeDasharray = total;
    desenhar();
  }

  function desenhar() {
    feito.style.strokeDashoffset = total * (1 - atual);
    const ponta = feito.getPointAtLength(total * atual);
    lamina.setAttribute("transform", `translate(${ponta.x.toFixed(1)} ${ponta.y.toFixed(1)}) scale(0.58)`);
    form.classList.toggle("cortando", atual > 0.002 && atual < 0.998);
  }

  function andar() {
    quadro = 0;
    atual += (destino - atual) * 0.09;
    if (parado || Math.abs(destino - atual) < 0.001) atual = destino;
    desenhar();
    if (atual !== destino) quadro = requestAnimationFrame(andar);
  }

  function conferir() {
    const dados = new FormData(form);
    const prontas = PARTES.filter((nome) => String(dados.get(nome) || "").trim().length > 1);
    destino = prontas.length / PARTES.length;
    if (!quadro) quadro = requestAnimationFrame(andar);
  }

  form.addEventListener("input", conferir);
  form.addEventListener("change", () => setTimeout(conferir));
  form.addEventListener("reset", () => setTimeout(conferir));
  new ResizeObserver(contornar).observe(form);
  contornar();
  conferir(); // o navegador pode ter guardado o que já estava preenchido
})();
