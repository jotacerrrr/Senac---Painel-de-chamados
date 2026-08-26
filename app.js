// AULA 01 — DESENVOLVIMENTO DE SOFTWARE APOIADO POR IA

const form = document.querySelector("#formChamado");
const titulo = document.querySelector("#titulo");
const categoria = document.querySelector("#categoria");
const prioridade = document.querySelector("#prioridade");
const descricao = document.querySelector("#descricao");
const mensagemErro = document.querySelector("#mensagemErro");

// Seletores para edição do formulário
const tituloFormulario = document.querySelector("#tituloFormulario");
const botaoSalvar = document.querySelector("#botaoSalvar");

const listaChamados = document.querySelector("#listaChamados");
const filtroStatus = document.querySelector("#filtroStatus");
const busca = document.querySelector("#busca");
const totalChamados = document.querySelector("#totalChamados");
const totalAbertos = document.querySelector("#totalAbertos");

// Estado de edição e lista salva
let chamadoEmEdicaoId = null;
let chamados = JSON.parse(localStorage.getItem("chamados")) || [];

// UTILITÁRIO DE SEGURANÇA: Previne injeção de código (XSS)
function escaparHTML(str) {
  if (!str) return "";
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
}

// TODO 1 — Recebe dados por argumento (desacoplado do DOM)
function criarChamado(dados) {
  return {
    id: Date.now(),
    titulo: dados.titulo,
    categoria: dados.categoria,
    prioridade: dados.prioridade,
    descricao: dados.descricao,
    status: "Aberto"
  };
}

// UTILITÁRIO DE UI: Atualização isolada das estatísticas
function atualizarContadores() {
  totalChamados.textContent = chamados.length;
  totalAbertos.textContent = chamados.filter(c => c.status === "Aberto").length;
}

// TODO 2 — Renderização visual da lista
// A) NOVAS FUNÇÕES AUXILIARES

function obterChamadosVisiveis() {
  const filtro = filtroStatus.value;
  const textoBusca = busca ? busca.value.toLowerCase().trim() : "";

  return chamados.filter(chamado => {
    const bateuStatus = filtro === "Todos" || chamado.status === filtro;
    const bateuTexto = chamado.titulo.toLowerCase().includes(textoBusca) || 
                       chamado.descricao.toLowerCase().includes(textoBusca);

    return bateuStatus && bateuTexto;
  });
}

function atualizarIndicadores() {
  totalChamados.textContent = chamados.length;
  totalAbertos.textContent = chamados.filter(c => c.status === "Aberto").length;
}

// B) NOVA renderizarChamados() REFATORADA

function renderizarChamados() {
  const chamadosFiltrados = obterChamadosVisiveis();

  if (chamadosFiltrados.length === 0) {
    listaChamados.innerHTML = "<p>Nenhum chamado cadastrado.</p>";
  } else {
    listaChamados.innerHTML = chamadosFiltrados.map(chamado => `
      <div class="card">
        <h3>${escaparHTML(chamado.titulo)}</h3>
        <p><strong>Categoria:</strong> ${escaparHTML(chamado.categoria)}</p>
        <p><strong>Prioridade:</strong> ${escaparHTML(chamado.prioridade)}</p>
        <p><strong>Descrição:</strong> ${escaparHTML(chamado.descricao)}</p>
        <p><strong>Status:</strong> ${escaparHTML(chamado.status)}</p>
        
        <div class="acoes">
          <button onclick="avancarStatus(${chamado.id})">Avançar status</button>
          <button class="secundario" onclick="editarChamado(${chamado.id})">Editar</button>
          <button class="perigo" onclick="excluirChamado(${chamado.id})">Excluir</button>
        </div>
      </div>
    `).join("");
  }

  atualizarIndicadores();
}

// UTILITÁRIO DE UI: Reset padronizado do formulário
function resetarFormulario() {
  chamadoEmEdicaoId = null;
  form.reset();
  if (tituloFormulario) tituloFormulario.textContent = "Novo chamado";
  if (botaoSalvar) botaoSalvar.textContent = "Cadastrar chamado";
}

// EDIÇÃO DE CHAMADO
function editarChamado(id) {
  const chamado = chamados.find(c => c.id === id);

  if (chamado) {
    titulo.value = chamado.titulo;
    categoria.value = chamado.categoria;
    prioridade.value = chamado.prioridade;
    descricao.value = chamado.descricao;
    
    chamadoEmEdicaoId = id;
    
    if (tituloFormulario) tituloFormulario.textContent = "Editar chamado";
    if (botaoSalvar) botaoSalvar.textContent = "Salvar alterações";
    
    titulo.focus();
  }
}

// MISSÃO 2 / MISSÃO 3 — EXCLUSÃO DE CHAMADO
function excluirChamado(id) {
  if (confirm("Deseja excluir este chamado?")) {
    chamados = chamados.filter(chamado => chamado.id !== id);
    salvarChamados();
    renderizarChamados();
  }
}

// TODO 3 — AVANÇAR STATUS
function avancarStatus(id) {
  const chamado = chamados.find(c => c.id === id);

  if (chamado) {
    if (chamado.status === "Aberto") {
      chamado.status = "Em andamento";
    } else if (chamado.status === "Em andamento") {
      chamado.status = "Concluído";
    }
    
    salvarChamados();
    renderizarChamados();
  }
}

// TODO 4 — SUBMIT DO FORMULÁRIO (CADASTRAR / EDITAR)
form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (titulo.value.trim() === "" || descricao.value.trim() === "") {
    mensagemErro.textContent = "Preencha título e descrição.";
    return;
  }

  mensagemErro.textContent = "";

  if (chamadoEmEdicaoId === null) {
    const novoChamado = criarChamado({
      titulo: titulo.value,
      categoria: categoria.value,
      prioridade: prioridade.value,
      descricao: descricao.value
    });
    chamados.push(novoChamado);
  } else {
    const chamado = chamados.find(c => c.id === chamadoEmEdicaoId);
    if (chamado) {
      chamado.titulo = titulo.value;
      chamado.categoria = categoria.value;
      chamado.prioridade = prioridade.value;
      chamado.descricao = descricao.value;
    }
  }

  salvarChamados();
  resetarFormulario();
  renderizarChamados();
});

// TODO 5 — PERSISTÊNCIA NO LOCALSTORAGE
function salvarChamados() {
  localStorage.setItem("chamados", JSON.stringify(chamados));
}

// LISTENERS E INICIALIZAÇÃO
filtroStatus.addEventListener("change", renderizarChamados);

if (busca) {
  busca.addEventListener("input", renderizarChamados);
}

renderizarChamados();