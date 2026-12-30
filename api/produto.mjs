// Prévia do link de um produto no WhatsApp, Facebook, Telegram e parecidos.
// Eles não rodam o JavaScript do site, então recebem a própria página do
// produto já com a foto, o nome e a descrição certos no cabeçalho.
// Só esses aplicativos passam por aqui (vercel.json); os clientes, não.
// As fotos de prévia ficam em imagens/previa/<código do produto>.jpg.
const SITE = "https://www.smartshield.com.br/";
const BANCO = "https://jfpqiwdhbumltbmuvbyn.supabase.co/rest/v1/site_produtos";
const CHAVE = "sb_publishable_lHvKk9Mypn0qfP8A5JVk8Q_w-EXmPaX";

const escapar = (texto) =>
  String(texto).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const buscar = (url, opcoes = {}) =>
  fetch(url, { signal: AbortSignal.timeout(5000), ...opcoes });

async function lerProduto(id) {
  if (!/^[a-z0-9-]{1,49}$/.test(id)) return null;
  const resposta = await buscar(
    `${BANCO}?select=id,nome,descricao,subtitulo,imagem&id=eq.${id}`,
    { headers: { apikey: CHAVE } },
  );
  if (!resposta.ok) throw new Error(`banco respondeu ${resposta.status}`);
  return (await resposta.json())[0] || null;
}

// foto enviada pelo painel vale como está; sem prévia pronta, fica a geral
async function lerFoto(produto) {
  if (/^https:\/\//.test(produto.imagem)) return { url: produto.imagem };
  const url = `${SITE}imagens/previa/${produto.id}.jpg`;
  const existe = await buscar(url, { method: "HEAD" }).then((r) => r.ok, () => false);
  return existe ? { url, medida: true } : null;
}

function trocar(html, propriedade, valor) {
  const marca = new RegExp(`(<meta\\s+(?:name|property)="${propriedade}"\\s+content=")[^"]*(")`);
  return html.replace(marca, (_, antes, depois) => antes + escapar(valor) + depois);
}

export async function GET(pedido) {
  const id = new URL(pedido.url).searchParams.get("id") || "";
  const [pagina, produto] = await Promise.all([
    buscar(`${SITE}individual.html`).then((r) => (r.ok ? r.text() : null), () => null),
    lerProduto(id).catch((erro) => {
      console.error("Prévia do produto:", erro.message);
      return undefined;
    }),
  ]);
  if (!pagina) return new Response("Tente de novo em instantes.", { status: 503 });

  let html = pagina;
  if (produto) {
    const endereco = `${SITE}individual.html?id=${produto.id}`;
    const descricao = produto.subtitulo || produto.descricao || "";
    html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${escapar(produto.nome)} | Smart Shield</title>`);
    html = trocar(html, "og:title", produto.nome);
    if (descricao) {
      html = trocar(html, "description", descricao);
      html = trocar(html, "og:description", descricao);
    }
    const foto = await lerFoto(produto);
    if (foto) {
      html = trocar(html, "og:image", foto.url);
      html = trocar(html, "og:image:alt", produto.nome);
      if (!foto.medida)
        html = html.replace(/\s*<meta\s+property="og:image:(?:width|height)"[^>]*>/g, "");
    }
    html = html.replace("</head>", () => `<meta property="og:url" content="${endereco}" />\n</head>`);
  }
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": produto ? "public, s-maxage=600" : "no-store",
    },
  });
}
