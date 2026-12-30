// Mapa do site para o Google (https://www.smartshield.com.br/sitemap.xml).
// Os produtos vêm do banco: o que é ligado ou desligado no painel
// entra ou sai do mapa sozinho.
const SITE = "https://www.smartshield.com.br/";
const BANCO =
  "https://jfpqiwdhbumltbmuvbyn.supabase.co/rest/v1/site_produtos?select=id,atualizado_em&order=ordem.asc";
const CHAVE = "sb_publishable_lHvKk9Mypn0qfP8A5JVk8Q_w-EXmPaX";
const PAGINAS = ["", "catalogo.html", "parceiros.html", "privacidade.html"];

const url = (caminho, data) =>
  `<url><loc>${SITE}${caminho}</loc>${data ? `<lastmod>${data}</lastmod>` : ""}</url>`;

export async function GET() {
  try {
    const resposta = await fetch(BANCO, {
      headers: { apikey: CHAVE },
      signal: AbortSignal.timeout(6000),
    });
    if (!resposta.ok) throw new Error(`banco respondeu ${resposta.status}`);
    const produtos = await resposta.json();
    const linhas = [
      ...PAGINAS.map((pagina) => url(pagina)),
      ...produtos.map((p) =>
        url(
          `individual.html?id=${encodeURIComponent(p.id)}`,
          new Date(p.atualizado_em).toISOString().slice(0, 10),
        ),
      ),
    ];
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${linhas.join("\n")}\n</urlset>\n`,
      {
        headers: {
          "Content-Type": "application/xml; charset=utf-8",
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch (erro) {
    // o Google tenta de novo depois, em vez de achar que os produtos sumiram
    console.error("Mapa do site:", erro.message);
    return new Response("Tente de novo em instantes.", {
      status: 503,
      headers: { "Retry-After": "600", "Cache-Control": "no-store" },
    });
  }
}
