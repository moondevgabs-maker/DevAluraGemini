/**
 * Arquivo: script.js
 * Descrição: Manipulação do DOM, carregamento assíncrono de dados e FILTRAGEM DINÂMICA.
 */

let cardsDataGlobal = []; // Variável global para armazenar os dados

document.addEventListener("DOMContentLoaded", function () {
  carregarCards();

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    // Adiciona ouvinte para a busca dinâmica ao digitar
    searchInput.addEventListener("input", filtrarCards);
  }

  // O botão 'Buscar' ativa a filtragem manual, se necessário
  const botaoBusca = document.getElementById("botao-busca");
  if (botaoBusca) {
    botaoBusca.addEventListener("click", iniciarBusca);
  }
});

/**
 * Função Assíncrona para buscar os dados dos cards (data.json) e exibi-los.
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
    cardsDataGlobal = cardsData; // Armazena os dados

    exibirCards(cardsDataGlobal);
  } catch (error) {
    console.error("Erro ao invocar dados do Grimório:", error);
    document.querySelector(".knowledge-cards").innerHTML =
      '<p style="text-align: center; color: var(--accent-red);">Não foi possível carregar o Grimório. Verifique o console.</p>';
  }
}

/**
 * Função para filtrar os cards dinamicamente com base no input.
 */
function filtrarCards() {
  const termo = document
    .getElementById("search-input")
    .value.toLowerCase()
    .trim();

  const cardsFiltrados = cardsDataGlobal.filter((item) => {
    const titulo = item.titulo.toLowerCase();
    const descricao = item.descricao.toLowerCase();

    return titulo.includes(termo) || descricao.includes(termo);
  });

  exibirCards(cardsFiltrados);

  if (cardsFiltrados.length === 0 && termo.length > 0) {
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

  // Limpa o container
  container.innerHTML = "<h2>📚Grimório de Conhecimentos</h2>";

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

    expandedContent.innerHTML = `<p class="detail-text">${item.descricao}</p>`;

    card.appendChild(expandButton);
    card.appendChild(expandedContent);

    // Adiciona o ouvinte de evento para a expansão NO BOTÃO
    expandButton.addEventListener("click", function (event) {
      event.preventDefault(); // Impede o salto de tela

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
  const inputBusca = document.getElementById("search-input");
  if (inputBusca.value.trim().length > 0) {
    filtrarCards();
  } else {
    alert("Por favor, invoque um termo para a busca.");
  }
}
