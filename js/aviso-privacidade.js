// Aviso de cookies e privacidade: aparece uma vez e some quando a pessoa confirma.
(function () {
  const CHAVE = "aviso-privacidade";
  try {
    if (localStorage.getItem(CHAVE)) return;
  } catch {
    return; // navegador sem armazenamento: não insiste a cada página
  }

  const aviso = document.createElement("section");
  aviso.className = "aviso-privacidade";
  aviso.setAttribute("aria-label", "Aviso de cookies e privacidade");
  aviso.innerHTML = `
    <p>Não usamos cookies de anúncio nem de rastreamento. Os dados do cadastro de
    parceiro servem só para falar com você sobre a parceria.</p>
    <div>
      <button type="button">Entendi</button>
      <a href="privacidade.html">Ver a política</a>
    </div>`;

  aviso.querySelector("button").addEventListener("click", () => {
    try {
      localStorage.setItem(CHAVE, "visto");
    } catch {}
    aviso.classList.remove("visivel");
    setTimeout(() => aviso.remove(), 500);
  });

  document.body.append(aviso);
  setTimeout(() => aviso.classList.add("visivel"), 1200);
})();
