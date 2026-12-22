// ===================================================
// Guarda o cadastro de parceiro no banco (Supabase).
// Quem chama é js/parceiros.js, no envio do formulário.
// ===================================================
const SUPABASE_URL = "https://jfpqiwdhbumltbmuvbyn.supabase.co";
const SUPABASE_CHAVE = "sb_publishable_lHvKk9Mypn0qfP8A5JVk8Q_w-EXmPaX";

// Devolve true só quando o banco confirma que guardou.
async function salvarParceiro(registro) {
  const controle = new AbortController();
  const limite = setTimeout(() => controle.abort(), 12000);

  try {
    const resposta = await fetch(SUPABASE_URL + "/rest/v1/site_parceiros", {
      method: "POST",
      headers: {
        apikey: SUPABASE_CHAVE,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(registro),
      keepalive: true, // termina o envio mesmo se o WhatsApp abrir por cima
      signal: controle.signal,
    });
    if (!resposta.ok)
      console.warn("Cadastro não foi guardado no banco:", resposta.status);
    return resposta.ok;
  } catch (erro) {
    console.warn("Cadastro não foi guardado no banco:", erro.message);
    return false;
  } finally {
    clearTimeout(limite);
  }
}
