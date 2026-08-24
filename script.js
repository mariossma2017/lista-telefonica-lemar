/* ===================================================================
   Lista Telefônica Lemar — lógica da aplicação
   ===================================================================

   COMO CADASTRAR / ALTERAR / EXCLUIR CONTATOS
   --------------------------------------------------------------
   Todos os contatos ficam no array CONTATOS logo abaixo.

   Para INCLUIR um novo contato, copie o bloco de exemplo e cole
   dentro do array, preenchendo os campos:

     {
       nome: "Nome Completo",
       cargo: "Cargo do colaborador",
       setor: "SSMA" | "Operações" | "RH" | "Manutenção",
       telefoneExibido: "(19) 90000-0000",     // como aparece no cartão
       telefoneLigacao: "+5519900000000",       // usado no link "Ligar"
       whatsapp: "5519900000000",               // apenas números, com DDI 55
       mensagemWhatsapp: "Olá! Sou motorista da Lemar e preciso de apoio.",
       email: "nome@lemar.com.br"               // ou null se não houver e-mail
     }

   Para ALTERAR um contato, edite diretamente os valores do objeto.

   Para EXCLUIR um contato, remova o objeto inteiro (do "{" ao "}").

   Se o setor ainda não tiver nenhum contato, a tela mostra
   automaticamente a mensagem "Nenhum contato encontrado".
   --------------------------------------------------------------- */

const CONTATOS = [
  {
    nome: "Mario Viana",
    cargo: "Gerente de SSMA",
    setor: "SSMA",
    telefoneExibido: "(19) 98715-1852",
    telefoneLigacao: "+5519987151852",
    whatsapp: "5519987151852",
    mensagemWhatsapp: "Olá, Mario. Sou motorista da Lemar e preciso de apoio.",
    email: null
  }

  /* Adicione novos contatos aqui, seguindo o modelo acima. */
];

/* ------------------------------------------------------------------ */

const gridEl = document.getElementById("contacts-grid");
const emptyStateEl = document.getElementById("empty-state");
const searchInputEl = document.getElementById("search-input");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const showAllBtn = document.getElementById("show-all-btn");

let setorAtivo = "Todos";
let termoBusca = "";

function normalizar(texto) {
  return (texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function obterIniciais(nomeCompleto) {
  const partes = nomeCompleto.trim().split(/\s+/);
  const primeira = partes[0]?.[0] || "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

function contatoCorresponde(contato) {
  const dentroDoSetor = setorAtivo === "Todos" || contato.setor === setorAtivo;
  if (!dentroDoSetor) return false;

  if (!termoBusca) return true;

  const alvo = normalizar(`${contato.nome} ${contato.cargo} ${contato.setor}`);
  return alvo.includes(normalizar(termoBusca));
}

function criarLinkWhatsapp(contato) {
  const mensagem = encodeURIComponent(contato.mensagemWhatsapp || "");
  return `https://wa.me/${contato.whatsapp}?text=${mensagem}`;
}

function criarCartao(contato) {
  const card = document.createElement("article");
  card.className = "contact-card";

  const top = document.createElement("div");
  top.className = "contact-card-top";

  const iniciais = document.createElement("div");
  iniciais.className = "contact-initials";
  iniciais.textContent = obterIniciais(contato.nome);
  iniciais.setAttribute("aria-hidden", "true");

  const heading = document.createElement("div");
  heading.className = "contact-heading";

  const setorTag = document.createElement("span");
  setorTag.className = "contact-setor";
  setorTag.textContent = contato.setor;

  const nome = document.createElement("h2");
  nome.className = "contact-name";
  nome.textContent = contato.nome;

  const cargo = document.createElement("p");
  cargo.className = "contact-cargo";
  cargo.textContent = contato.cargo;

  heading.append(setorTag, nome, cargo);
  top.append(iniciais, heading);

  const info = document.createElement("div");
  info.className = "contact-info";

  const telefoneSpan = document.createElement("span");
  telefoneSpan.textContent = `Telefone: ${contato.telefoneExibido}`;

  const emailSpan = document.createElement("span");
  if (contato.email) {
    emailSpan.textContent = `E-mail: ${contato.email}`;
  } else {
    emailSpan.textContent = "E-mail ainda não cadastrado";
    emailSpan.className = "no-email";
  }

  info.append(telefoneSpan, emailSpan);

  const actions = document.createElement("div");
  actions.className = "contact-actions";

  const btnLigar = document.createElement("a");
  btnLigar.className = "action-btn action-call";
  btnLigar.href = `tel:${contato.telefoneLigacao}`;
  btnLigar.setAttribute("aria-label", `Ligar para ${contato.nome}`);
  btnLigar.textContent = "Ligar";

  const btnWhats = document.createElement("a");
  btnWhats.className = "action-btn action-whatsapp";
  btnWhats.href = criarLinkWhatsapp(contato);
  btnWhats.target = "_blank";
  btnWhats.rel = "noopener noreferrer";
  btnWhats.setAttribute("aria-label", `Enviar WhatsApp para ${contato.nome}`);
  btnWhats.textContent = "WhatsApp";

  const btnEmail = document.createElement(contato.email ? "a" : "button");
  btnEmail.className = "action-btn action-email";
  btnEmail.textContent = "E-mail";
  if (contato.email) {
    btnEmail.href = `mailto:${contato.email}`;
    btnEmail.setAttribute("aria-label", `Enviar e-mail para ${contato.nome}`);
  } else {
    btnEmail.type = "button";
    btnEmail.disabled = true;
    btnEmail.classList.add("is-disabled");
    btnEmail.setAttribute("aria-label", `E-mail de ${contato.nome} ainda não cadastrado`);
  }

  actions.append(btnLigar, btnWhats, btnEmail);

  card.append(top, info, actions);
  return card;
}

function renderizar() {
  const contatosFiltrados = CONTATOS.filter(contatoCorresponde);

  gridEl.innerHTML = "";

  if (contatosFiltrados.length === 0) {
    gridEl.hidden = true;
    emptyStateEl.hidden = false;
    return;
  }

  gridEl.hidden = false;
  emptyStateEl.hidden = true;

  const fragmento = document.createDocumentFragment();
  contatosFiltrados.forEach((contato) => fragmento.appendChild(criarCartao(contato)));
  gridEl.appendChild(fragmento);
}

function definirSetorAtivo(setor) {
  setorAtivo = setor;

  filterButtons.forEach((botao) => {
    const ativo = botao.dataset.setor === setor;
    botao.classList.toggle("is-active", ativo);
    botao.setAttribute("aria-pressed", String(ativo));
  });

  renderizar();
}

filterButtons.forEach((botao) => {
  botao.addEventListener("click", () => definirSetorAtivo(botao.dataset.setor));
});

searchInputEl.addEventListener("input", (evento) => {
  termoBusca = evento.target.value;
  renderizar();
});

showAllBtn.addEventListener("click", () => {
  termoBusca = "";
  searchInputEl.value = "";
  definirSetorAtivo("Todos");
});

renderizar();
