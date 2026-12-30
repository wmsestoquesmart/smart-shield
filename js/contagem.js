// ===================================================
// Conta visitas e cliques no WhatsApp, sem saber quem é a pessoa:
// não usa cookie nem guarda nome, telefone ou IP.
// Os números aparecem na aba Contatos do painel.
// ===================================================
(function () {
  // cópias de teste e robôs não entram na conta
  if (!/^(www\.)?smartshield\.com\.br$/.test(location.hostname)) return;
  if (navigator.webdriver) return;

  const URL_BANCO = "https://jfpqiwdhbumltbmuvbyn.supabase.co/rest/v1/site_eventos";
  const CHAVE = "sb_publishable_lHvKk9Mypn0qfP8A5JVk8Q_w-EXmPaX";
  const parametros = new URLSearchParams(location.search);

  const arquivo = location.pathname.split("/").pop().replace(".html", "") || "index";
  const pagina = {
    index: "inicio",
    catalogo: "catalogo",
    individual: "produto",
    parceiros: "parceiros",
    privacidade: "privacidade",
  }[arquivo];
  if (!pagina) return;

  // anotações que somem quando a aba do navegador é fechada
  const memoria = {};
  const ler = (nome) => {
    try {
      return sessionStorage.getItem("ss-" + nome);
    } catch {
      return memoria[nome] ?? null;
    }
  };
  const anotar = (nome, valor) => {
    try {
      sessionStorage.setItem("ss-" + nome, valor);
    } catch {
      memoria[nome] = valor;
    }
  };

  function descobrirOrigem() {
    let site = "";
    try {
      site = new URL(document.referrer).hostname;
    } catch {}
    const pista = [
      parametros.get("utm_source") || "",
      parametros.has("gclid") ? "google" : "",
      site,
      /Instagram/.test(navigator.userAgent) ? "instagram" : "",
      /FBAN|FBAV/.test(navigator.userAgent) ? "facebook" : "",
    ]
      .join(" ")
      .toLowerCase();
    if (/instagram|\big\b/.test(pista)) return "instagram";
    if (/facebook|\bfb\b/.test(pista)) return "facebook";
    if (/whatsapp|\bwa\.me\b|\bwl\.co\b/.test(pista)) return "whatsapp";
    if (/google/.test(pista)) return "google";
    // por último: o link de lá já vem marcado com a rede de onde a pessoa veio
    if (/links\.smartshield/.test(pista)) return "links";
    return site && !/(^|\.)smartshield\.com\.br$/.test(site) ? "outro" : "direto";
  }

  const origem = ler("origem") || descobrirOrigem();
  const aparelho = matchMedia("(pointer: coarse)").matches ? "celular" : "computador";

  function contar(dados) {
    fetch(URL_BANCO, {
      method: "POST",
      headers: {
        apikey: CHAVE,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ pagina, origem, aparelho, ...dados }),
      keepalive: true, // termina o envio mesmo se o WhatsApp abrir por cima
    }).catch(() => {}); // a contagem nunca pode atrapalhar o site
  }

  // uma visita por aba; página do site aberta em outra aba não é visita nova
  if (!ler("origem")) {
    anotar("origem", origem);
    const veioDoSite = /^https:\/\/(www\.)?smartshield\.com\.br\//.test(document.referrer);
    if (!veioDoSite) contar({ tipo: "visita" });
  }

  const id = parametros.get("id") || "";
  const produto = pagina === "produto" && /^[a-z0-9-]{1,49}$/.test(id) ? id : null;

  function clicou(evento) {
    if (evento.type === "auxclick" && evento.button !== 1) return;
    const link = evento.target.closest?.('a[href*="wa.me/"]');
    if (!link) return;
    // a mesma pessoa clicando de novo no mesmo assunto conta uma vez só
    const assunto = "zap-" + (produto || pagina);
    if (ler(assunto)) return;
    anotar(assunto, "1");
    const botao = link.closest("header")
      ? "menu"
      : link.matches(".whatsapp-float")
        ? "flutuante"
        : link.closest("footer")
          ? "rodape"
          : "pagina";
    contar({ tipo: "whatsapp", botao, produto });
  }
  addEventListener("click", clicou, true);
  addEventListener("auxclick", clicou, true);
})();
