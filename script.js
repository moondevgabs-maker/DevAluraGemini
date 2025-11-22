/**
 * Arquivo: script.js
 * Descrição: Manipulação do DOM, carregamento assíncrono de dados e FILTRAGEM DINÂMICA.
 * Funcionalidades:
 * 1. Carrega dados do 'data.json' (base de conhecimento gerada pela Gemini API).
 * 2. Implementa busca em tempo real em Título, Descrição e Tags (Busca Mágica 360°).
 * 3. Implementa expansão/contração de cards pelo clique no botão 'Ver Rituais'.
 */

let cardsDataGlobal = []; // Variável global para armazenar os dados do Grimório

document.addEventListener("DOMContentLoaded", function () {
  // Inicia o carregamento dos dados e a renderização inicial
  carregarCards();

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    // Adiciona ouvinte para a busca dinâmica (executa a cada letra digitada)
    searchInput.addEventListener("input", filtrarCards);
  }

  const botaoBusca = document.getElementById("botao-busca");
  if (botaoBusca) {
    // O botão também pode acionar o filtro (garante que funciona se o usuário pressionar Enter ou clicar)
    botaoBusca.addEventListener("click", iniciarBusca);
  }
});

/**
 * Função Assíncrona para buscar os dados do 'data.json'.
 */
async function carregarCards() {
  try {
    const resposta = await fetch("data.json");

    if (!resposta.ok) {
      throw new Error(
        `Erro de rede ou arquivo não encontrado: ${resposta.status}`
      );
    }

    const cardsData = await resposta.json();
    cardsDataGlobal = cardsData; // Armazena os dados globalmente

    exibirCards(cardsDataGlobal);
  } catch (error) {
    console.error("Erro ao invocar dados do Grimório:", error);
    document.querySelector(".knowledge-cards").innerHTML =
      '<p style="text-align: center; color: var(--accent-red);">Não foi possível carregar o Grimório. Verifique se o arquivo data.json foi gerado corretamente.</p>';
  }
}

/**
 * Função para filtrar os cards dinamicamente com base no input.
 */
function filtrarCards() {
  // Converte o termo de busca para minúsculo e remove espaços extras
  const termo = document
    .getElementById("search-input")
    .value.toLowerCase()
    .trim();

  // Se o campo estiver vazio, mostra todos os cards
  if (termo.length === 0) {
    exibirCards(cardsDataGlobal);
    return;
  }

  // Filtra o array global de dados (Busca 360°: Título, Descrição e Tags)
  const cardsFiltrados = cardsDataGlobal.filter((item) => {
    // Garante que o item não é nulo antes de chamar .toLowerCase()
    const titulo = item.titulo ? item.titulo.toLowerCase() : "";
    const descricao = item.descricao ? item.descricao.toLowerCase() : "";

    // CORREÇÃO CRÍTICA: Verifica se tags é um array antes de usar .join() e o converte para string
    let tagsString = "";
    if (Array.isArray(item.tags)) {
      tagsString = item.tags.join(", ").toLowerCase();
    }

    // POSIÇÃO DA LÓGICA DE FILTRO: Retorna TRUE se o termo estiver presente em TÍTULO OU DESCRIÇÃO OU TAGS
    return (
      titulo.includes(termo) ||
      descricao.includes(termo) ||
      tagsString.includes(termo)
    );
  });

  exibirCards(cardsFiltrados);

  // Feedback caso não encontre nada
  if (cardsFiltrados.length === 0) {
    document.querySelector(
      ".knowledge-cards"
    ).innerHTML = `<h2>📚Grimório de Conhecimentos</h2><p style="text-align: center; color: var(--tertiary-color);">Nenhum feitiço encontrado para "${termo}". Tente outro caminho entre as sombras.</p>`;
  }
}

/**
 * Função para criar e exibir os cards dinamicamente no HTML.
 */
function exibirCards(data) {
  const container = document.querySelector(".knowledge-cards");
  if (!container) return;

  // Limpa o container e adiciona o título
  container.innerHTML = "<h2>📚Grimório de Conhecimentos</h2>";

  // Não renderiza se não houver dados
  if (
    data.length === 0 &&
    document.getElementById("search-input").value.length > 0
  )
    return;

  for (const item of data) {
    const card = document.createElement("article");
    card.classList.add("card");

    // --- CONTEÚDO SEMPRE VISÍVEL (Título e Ícone) ---
    card.innerHTML = `
            <i class="${item.icone} card-icon"></i>
            <h3>${item.titulo}</h3>
        `;

    // --- Botão de Expansão (Sempre visível) ---
    const expandButton = document.createElement("a");
    expandButton.textContent = "Ver Rituais";
    expandButton.href = "#";
    expandButton.classList.add("action-button");

    // --- CONTEÚDO OCULTO (Descrição) ---
    const expandedContent = document.createElement("div");
    expandedContent.classList.add("card-expand-content");

    // A descrição do card é o conteúdo expandido
    expandedContent.innerHTML = `<p class="detail-text">${item.descricao}</p>`;

    card.appendChild(expandButton);
    card.appendChild(expandedContent);

    // Adiciona o ouvinte de evento para a expansão NO BOTÃO
    expandButton.addEventListener("click", function (event) {
      event.preventDefault(); // Impede o salto de tela (href="#")

      const card = this.closest(".card"); // Pega o card pai
      card.classList.toggle("expanded");

      // Altera o texto do botão
      if (card.classList.contains("expanded")) {
        this.textContent = "Ocultar Rituais";
      } else {
        this.textContent = "Ver Rituais";
      }
    });

    container.appendChild(card);
  }
}

/**
 * Função de busca (Para o botão, apenas força a filtragem).
 */
function iniciarBusca() {
  filtrarCards();
}
