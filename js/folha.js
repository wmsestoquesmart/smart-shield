// Desenha a página se abrindo como uma folha de papel, do canto de baixo
// à direita até o canto de cima à esquerda. Quem chama é o js/passos.js.
//
// A folha dá a volta em um rolo de raio R: a parte lisa ainda é a página
// (recortada por clip-path) e o verso é pintado por cima, na placa de vídeo.
// Medidas ao longo da folha:  s = distância do canto de baixo à direita
//                             v = posição ao longo da dobra
//                             u = quanto de papel já passou da dobra
window.criarFolha = function (pagina, canvas, aoFalhar) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false });
  if (!gl) return null; // sem WebGL o rodapé só vem depois da página

  const VERTICE = `#version 300 es
  in vec2 p;
  void main() { gl_Position = vec4(p, 0., 1.); }`;

  const PIXEL = `#version 300 es
  precision highp float;
  uniform vec2 tela, d;                    // tamanho da tela; direção da dobra
  uniform float escala, base, curva, meio, metade, R, quarto;
  out vec4 cor;
  const float PI = 3.14159265;

  // distância até a borda do papel (negativa do lado de fora)
  float borda(float s, float v) {
    vec2 q = tela + vec2(s * d.x - v * d.y, s * d.y + v * d.x);
    return min(min(q.x, tela.x - q.x), min(q.y, tela.y - q.y));
  }
  float cobre(float b) { return clamp(b / max(fwidth(b), 1e-4) + .5, 0., 1.); }
  void sobre(vec3 c, float a) { cor = vec4(mix(cor.rgb, c, a), a + cor.a * (1. - a)); }

  void main() {
    vec2 P = vec2(gl_FragCoord.x / escala, tela.y - gl_FragCoord.y / escala) - tela;
    float s = dot(P, d), v = P.y * d.x - P.x * d.y;
    float x = (v - meio) / metade;
    float t = base - curva * x * x;
    float a = s - (t - R);                 // 0 na borda da curva, R no alto dela
    float k = clamp(a / R, 0., 1.);
    float corte = clamp(a * escala + .5, 0., 1.);

    // verso
    float u = a < R ? quarto + R * acos(clamp((t - s) / R, -1., 1.)) : quarto + PI * .5 * R + s - t;
    float bVerso = borda(t - u, v);
    float verso = cobre(bVerso) * corte;
    float subida = .46 + .52 * sin(min(k / .72, 1.) * PI * .5);
    float luz = k < .72 ? subida : mix(.98, .89, smoothstep(.72, 1., k));
    float longe = max(a - R, 0.) / max(tela.x, tela.y);
    luz += smoothstep(0., .16, longe) * .035 - smoothstep(.12, 1., longe) * .22;

    // frente, só o comecinho que sobe pelas pontas
    float bFrente = borda(t - quarto * asin(clamp((t - s) / R, 0., 1.)) / (PI * .5), v);
    float frente = a < R + 1. ? cobre(bFrente) * corte : 0.;

    // sombra: no rodapé, junto da dobra, e na página, junto da ponta
    float fora = max(-a, 0.) / (R * .9);
    float perto = exp(min(max(bVerso, a < R ? bFrente : -1e3), 0.) / 14.);
    float sombra = a < 0. ? .34 * pow(max(1. - fora, 0.), 2.) : .32 * perto;

    cor = vec4(0., 0., 0., sombra);
    sobre(vec3(mix(.12, .03, k)), frente);
    float grao = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
    sobre(vec3(luz + grao / 200.), verso);
    cor.rgb *= cor.a;
  }`;

  const programa = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTICE], [gl.FRAGMENT_SHADER, PIXEL]].forEach(([tipo, texto]) => {
    const sombreador = gl.createShader(tipo);
    gl.shaderSource(sombreador, texto);
    gl.compileShader(sombreador);
    gl.attachShader(programa, sombreador);
  });
  gl.linkProgram(programa);
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return null;
  gl.useProgram(programa);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const lugar = gl.getAttribLocation(programa, "p");
  gl.enableVertexAttribArray(lugar);
  gl.vertexAttribPointer(lugar, 2, gl.FLOAT, false, 0, 0);
  const uniforme = {};
  for (const nome of ["tela", "d", "escala", "base", "curva", "meio", "metade", "R", "quarto"])
    uniforme[nome] = gl.getUniformLocation(programa, nome);

  // a placa de vídeo pode soltar o desenho (celular em segundo plano, por exemplo)
  canvas.addEventListener("webglcontextlost", () => aoFalhar?.());

  const misturar = (a, b, k) => a + (b - a) * k;
  let anterior = "";

  return function desenhar(p, alturaPagina) {
    const W = document.documentElement.clientWidth;
    const H = innerHeight;
    const chave = p <= 0 ? "fechada" : p >= 1 ? "aberta" : `${p}|${W}|${H}|${alturaPagina}`;
    if (chave === anterior) return;
    anterior = chave;

    canvas.hidden = p <= 0 || p >= 1;
    pagina.style.visibility = p >= 1 ? "hidden" : "";
    if (canvas.hidden) {
      pagina.style.clipPath = "";
      return;
    }

    const R = Math.min(120, Math.max(46, Math.min(W, H) * 0.13)) * Math.min(1, 0.25 + p * 3);
    const barriga = Math.max(W, H) * 0.07;
    // direção em que a folha é puxada; vai deitando enquanto abre
    const diagonal = Math.atan2(H, W);
    const angulo = misturar(misturar(diagonal, Math.PI / 2, 0.36), diagonal + 0.08, p);
    const dx = -Math.cos(angulo);
    const dy = -Math.sin(angulo);

    const cantos = [[0, 0], [W, 0], [W, H], [0, H]].map(([x, y]) => [
      (x - W) * dx + (y - H) * dy,
      (y - H) * dx - (x - W) * dy,
    ]);
    const vs = cantos.map((c) => c[1]);
    const vMin = Math.min(...vs);
    const vMax = Math.max(...vs);
    const meio = (vMin + vMax) / 2;
    const metade = (vMax - vMin) / 2;
    const base = p * (cantos[0][0] + R + barriga + 8);
    const curva = barriga * Math.min(1, p * 4);
    const dobra = (v) => base - curva * ((v - meio) / metade) ** 2;

    // onde a folha começa e termina em cada linha v
    function faixa(v) {
      let min = Infinity;
      let max = -Infinity;
      for (let i = 0; i < 4; i++) {
        const [s1, v1] = cantos[i];
        const [s2, v2] = cantos[(i + 1) % 4];
        if (v < Math.min(v1, v2) - 0.01 || v > Math.max(v1, v2) + 0.01) continue;
        const s = Math.abs(v2 - v1) < 0.01 ? s1 : s1 + ((s2 - s1) * (v - v1)) / (v2 - v1);
        min = Math.min(min, s);
        max = Math.max(max, s);
      }
      return [min, max];
    }

    const linhas = vs.slice();
    for (let i = 0; i <= 40; i++) linhas.push(vMin + ((vMax - vMin) * i) / 40);
    linhas.sort((a, b) => a - b);
    // pontos exatos em que a dobra cruza as bordas, para não recortar os cantos
    for (const lado of [0, 1]) {
      const passou = (v) => dobra(v) > faixa(v)[lado];
      for (let i = 1, n = linhas.length; i < n; i++) {
        let a = linhas[i - 1];
        let b = linhas[i];
        const fim = passou(b);
        if (passou(a) === fim) continue;
        for (let k = 0; k < 14; k++) {
          const m = (a + b) / 2;
          if (passou(m) === fim) b = m;
          else a = m;
        }
        linhas.push((a + b) / 2);
      }
      linhas.sort((a, b) => a - b);
    }

    // a página pode ser mais alta que a tela (celular): recorta só o fim dela
    const sobra = Math.max(0, alturaPagina - H);
    // passa 2px da tela para a borda não deixar um fio da cor do rodapé
    const alem = (n, max) => (n < 0.5 ? -2 : n > max - 0.5 ? max + 2 : n);
    const ponto = (s, v) =>
      `${alem(W + s * dx - v * dy, W).toFixed(1)}px ${(alem(H + s * dy + v * dx, H) + sobra).toFixed(1)}px`;
    const ida = [];
    const volta = [];
    for (const v of linhas) {
      const [ini, fim] = faixa(v);
      ida.push(ponto(Math.min(fim, Math.max(ini, dobra(v) - 1)), v));
      volta.unshift(ponto(fim, v));
    }
    pagina.style.clipPath = `polygon(${[...ida, ...volta].join(",")})`;

    const escala = Math.min(2, devicePixelRatio || 1);
    const largura = Math.round(W * escala);
    const altura = Math.round(H * escala);
    if (canvas.width !== largura || canvas.height !== altura) {
      canvas.width = largura;
      canvas.height = altura;
      gl.viewport(0, 0, largura, altura);
    }
    gl.uniform2f(uniforme.tela, W, H);
    gl.uniform2f(uniforme.d, dx, dy);
    gl.uniform1f(uniforme.escala, escala);
    gl.uniform1f(uniforme.base, base);
    gl.uniform1f(uniforme.curva, curva);
    gl.uniform1f(uniforme.meio, meio);
    gl.uniform1f(uniforme.metade, metade);
    gl.uniform1f(uniforme.R, R);
    // a subida pela frente é curta, para as pontas não virarem abas pretas
    gl.uniform1f(uniforme.quarto, 0.28 * R);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
};
