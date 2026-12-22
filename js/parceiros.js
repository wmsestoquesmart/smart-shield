// FAQ
const faqs = document.querySelectorAll(".faq-item");

faqs.forEach((faq) => {
  const button = faq.querySelector(".faq-question");

  button.addEventListener("click", () => {
    const aberto = faq.classList.contains("active");

    faqs.forEach((item) => {
      item.classList.remove("active");
      item.querySelector(".faq-answer").style.maxHeight = null;
      item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    if (!aberto) {
      faq.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      const answer = faq.querySelector(".faq-answer");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// FORMULÁRIO DE PARCERIA

const estados = [
  { sigla: "AC", nome: "Acre" },
  { sigla: "AL", nome: "Alagoas" },
  { sigla: "AP", nome: "Amapá" },
  { sigla: "AM", nome: "Amazonas" },
  { sigla: "BA", nome: "Bahia" },
  { sigla: "CE", nome: "Ceará" },
  { sigla: "DF", nome: "Distrito Federal" },
  { sigla: "ES", nome: "Espírito Santo" },
  { sigla: "GO", nome: "Goiás" },
  { sigla: "MA", nome: "Maranhão" },
  { sigla: "MT", nome: "Mato Grosso" },
  { sigla: "MS", nome: "Mato Grosso do Sul" },
  { sigla: "MG", nome: "Minas Gerais" },
  { sigla: "PA", nome: "Pará" },
  { sigla: "PB", nome: "Paraíba" },
  { sigla: "PR", nome: "Paraná" },
  { sigla: "PE", nome: "Pernambuco" },
  { sigla: "PI", nome: "Piauí" },
  { sigla: "RJ", nome: "Rio de Janeiro" },
  { sigla: "RN", nome: "Rio Grande do Norte" },
  { sigla: "RS", nome: "Rio Grande do Sul" },
  { sigla: "RO", nome: "Rondônia" },
  { sigla: "RR", nome: "Roraima" },
  { sigla: "SC", nome: "Santa Catarina" },
  { sigla: "SP", nome: "São Paulo" },
  { sigla: "SE", nome: "Sergipe" },
  { sigla: "TO", nome: "Tocantins" },
];

const selectEstado = document.querySelector("#estado");
const selectCidade = document.querySelector("#cidade");

// listas personalizadas (js/lista.js)
if (selectEstado) criarLista(selectEstado, "Buscar estado");
const listaCidade = selectCidade && criarLista(selectCidade, "Buscar cidade");

// campo que entra no lugar da lista quando o IBGE não responde
const cidadeDigitada = document.createElement("input");
cidadeDigitada.type = "text";
cidadeDigitada.id = "cidade";
cidadeDigitada.name = "cidade";
cidadeDigitada.placeholder = "Digite sua cidade";
cidadeDigitada.minLength = 2;
cidadeDigitada.maxLength = 80;
cidadeDigitada.required = true;

function mostrarListaDeCidades(texto) {
  if (cidadeDigitada.isConnected) cidadeDigitada.replaceWith(listaCidade);
  selectCidade.innerHTML = `<option value="" disabled selected>${texto}</option>`;
  selectCidade.disabled = true;
}

if (selectEstado && selectCidade) {
  estados.forEach((estado) => {
    const opcao = document.createElement("option");
    opcao.value = estado.sigla;
    opcao.textContent = estado.nome;
    selectEstado.appendChild(opcao);
  });

  selectEstado.addEventListener("change", async () => {
    const uf = selectEstado.value;
    mostrarListaDeCidades("Carregando cidades...");

    const controle = new AbortController();
    const limite = setTimeout(() => controle.abort(), 8000);

    try {
      const resposta = await fetch(
        `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios`,
        { signal: controle.signal },
      );
      if (!resposta.ok) throw new Error("Falha na API do IBGE");

      const cidades = await resposta.json();
      if (selectEstado.value !== uf) return; // trocou de estado enquanto carregava
      selectCidade.innerHTML = `<option value="" disabled selected>Selecione a cidade</option>`;

      cidades.forEach((cidade) => {
        const opcao = document.createElement("option");
        opcao.value = cidade.nome;
        opcao.textContent = cidade.nome;
        selectCidade.appendChild(opcao);
      });

      selectCidade.disabled = false;
    } catch (erro) {
      console.error("Erro ao buscar cidades:", erro);
      if (selectEstado.value !== uf) return;
      cidadeDigitada.value = "";
      listaCidade.replaceWith(cidadeDigitada);
    } finally {
      clearTimeout(limite);
    }
  });
}

// opções de "O que você precisa?"
const checkboxesInteresse = document.querySelectorAll(
  'input[name="interesse"]',
);

// envio do formulário: guarda no banco (js/parceiros-supabase.js) e abre o WhatsApp
const formParceiro = document.querySelector("#formParceiro");
const formAviso = document.querySelector("#formAviso");

// e-mail, ou telefone com DDD (com ou sem o 55 na frente)
function contatoValido(contato) {
  if (contato.includes("@")) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contato);
  if (/[^\d\s()+.-]/.test(contato)) return false;
  return /^(55)?[1-9][1-9]\d{8,9}$/.test(contato.replace(/\D/g, ""));
}

function avisar(texto, tipo, whatsappUrl) {
  formAviso.textContent = texto;
  formAviso.className = `form-aviso ${tipo}`;
  if (!menosMovimento.matches)
    formAviso.animate(
      [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }],
      { duration: 350, easing: SUAVE },
    );
  if (!whatsappUrl) return;

  const link = document.createElement("a");
  link.href = whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Enviar pelo WhatsApp";
  formAviso.append(link);
}

if (formParceiro) {
  const botaoEnviar = formParceiro.querySelector(".btn-enviar");

  // o aviso do próprio site substitui o balão padrão do navegador
  formParceiro.noValidate = true;
  const desmarcar = (e) =>
    e.target.closest(".form-group")?.classList.remove("falta");
  formParceiro.addEventListener("input", desmarcar);
  formParceiro.addEventListener("change", desmarcar);

  formParceiro.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (botaoEnviar.disabled) return;

    const nome = document.querySelector("#nome")?.value.trim() || "";
    const contato = document.querySelector("#contato")?.value.trim() || "";
    const estado = selectEstado?.value || "";
    const cidade = document.querySelector("#cidade")?.value.trim() || "";

    const interesses = Array.from(checkboxesInteresse)
      .filter((c) => c.checked)
      .map((c) => c.value);

    const faltando = [
      [nome, "nome", "#nome"],
      [contato, "contato", "#contato"],
      [estado, "estado", "#estado"],
      [cidade, "cidade", "#cidade"],
      [interesses.length, "o que você precisa", 'input[name="interesse"]'],
    ].filter(([preenchido]) => !preenchido);

    formParceiro
      .querySelectorAll(".falta")
      .forEach((grupo) => grupo.classList.remove("falta"));

    if (faltando.length) {
      faltando.forEach(([, , campo]) =>
        formParceiro
          .querySelector(campo)
          .closest(".form-group")
          .classList.add("falta"),
      );
      avisar(
        `Falta preencher: ${faltando.map(([, texto]) => texto).join(", ")}.`,
        "erro",
      );
      formParceiro.querySelector(faltando[0][2]).focus();
      return;
    }

    if (nome.length < 2 || cidade.length < 2) {
      avisar("Confira o nome e a cidade: um deles está incompleto.", "erro");
      return;
    }

    if (!contatoValido(contato)) {
      avisar(
        "Confira o contato: digite um telefone com DDD, como (44) 99999-9999, ou um e-mail.",
        "erro",
      );
      document.querySelector("#contato").focus();
      return;
    }

    // na mensagem vai o texto que aparece no formulário
    const precisa = Array.from(checkboxesInteresse)
      .filter((c) => c.checked)
      .map((c) => c.closest("label").textContent.trim());

    const mensagem = encodeURIComponent(
      `Olá! Gostaria de ser parceiro da Smart Shield.\n\n` +
        `Nome: ${nome}\n` +
        `Contato: ${contato}\n` +
        `Estado: ${estado}\n` +
        `Cidade: ${cidade}\n` +
        `O que precisa: ${precisa.join(", ")}`,
    );

    const whatsappUrl = `https://wa.me/554499485216?text=${mensagem}`;

    // o WhatsApp abre já no clique; depois da espera o navegador bloquearia
    const envio = salvarParceiro({ nome, contato, estado, cidade, interesses });
    const abriu = window.open(whatsappUrl, "_blank");

    botaoEnviar.disabled = true;
    avisar("Enviando cadastro...", "");
    const guardou = await envio;
    botaoEnviar.disabled = false;

    // sem confirmação do banco, os dados continuam no formulário
    if (!guardou) {
      avisar(
        "Não conseguimos registrar seu cadastro. Mande seus dados para nossa equipe por aqui:",
        "erro",
        whatsappUrl,
      );
      return;
    }

    avisar(
      "Cadastro recebido! Nossa equipe entrará em contato em breve.",
      "sucesso",
      abriu ? null : whatsappUrl,
    );

    formParceiro.reset();
    mostrarListaDeCidades("Selecione o estado primeiro");
  });
}
