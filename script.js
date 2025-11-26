// Supondo que o JSON acima está em uma variável chamada cardsDataGlobal

function exibirCards(data) {
  const container = document.querySelector(".knowledge-cards");
  if (!container) return;
  container.innerHTML = "<h2>📚 Grimório de Conhecimentos</h2>";
  for (const item of data) {
    const card = document.createElement("article");
    card.classList.add("card");

    // Conteúdo sempre visível
    card.innerHTML = `
      <i class="${item.icone} card-icon"></i>
      <h3>${item.titulo}</h3>
      <p>${item.descricao}</p>
    `;

    // Botão de expansão
    const expandButton = document.createElement("a");
    expandButton.textContent = "Ver Rituais";
    expandButton.href = "#";
    expandButton.classList.add("action-button");

    // Conteúdo expandido (detalhes)
    const expandedContent = document.createElement("div");
    expandedContent.classList.add("card-expand-content");
    expandedContent.innerHTML = `
      <p class="detail-text">${item.descricao_longa || item.descricao}</p>
      ${item.exemplo_uso ? `<pre><code>${item.exemplo_uso}</code></pre>` : ""}
      ${
        item.principais_recursos
          ? `
        <strong>Principais recursos:</strong>
        <ul>${item.principais_recursos
          .map((r) => `<li>${r}</li>`)
          .join("")}</ul>
      `
          : ""
      }
      ${
        item.quando_usar
          ? `
        <strong>Quando usar:</strong>
        <ul>${item.quando_usar.map((r) => `<li>${r}</li>`).join("")}</ul>
      `
          : ""
      }
      ${
        item.quando_evitar
          ? `
        <strong>Quando evitar:</strong>
        <ul>${item.quando_evitar.map((r) => `<li>${r}</li>`).join("")}</ul>
      `
          : ""
      }
      ${
        item.links_uteis
          ? `
        <strong>Links úteis:</strong>
        <ul>${item.links_uteis
          .map(
            (l) => `<li><a href="${l.url}" target="_blank">${l.titulo}</a></li>`
          )
          .join("")}</ul>
      `
          : ""
      }
      <div class="meta">
        ${
          item.ano_lancamento
            ? `<span><strong>Ano:</strong> ${item.ano_lancamento}</span>`
            : ""
        }
        ${
          item.autor ? `<span><strong>Autor:</strong> ${item.autor}</span>` : ""
        }
      </div>
      <a href="${
        item.link
      }" target="_blank" class="external-link">Acessar site oficial</a>
    `;

    card.appendChild(expandButton);
    card.appendChild(expandedContent);

    expandButton.addEventListener("click", function (event) {
      event.preventDefault();
      const card = this.closest(".card");
      card.classList.toggle("expanded");
      this.textContent = card.classList.contains("expanded")
        ? "Ocultar Rituais"
        : "Ver Rituais";
    });

    container.appendChild(card);
  }
}

function filtrarCards() {
  const termo = document
    .getElementById("search-input")
    .value.toLowerCase()
    .trim();
  if (termo.length === 0) {
    exibirCards(cardsDataGlobal);
    return;
  }
  const cardsFiltrados = cardsDataGlobal.filter((item) => {
    const titulo = item.titulo?.toLowerCase() || "";
    const descricao = item.descricao?.toLowerCase() || "";
    const descricaoLonga = item.descricao_longa?.toLowerCase() || "";
    const recursos = (item.principais_recursos || []).join(", ").toLowerCase();
    const quandoUsar = (item.quando_usar || []).join(", ").toLowerCase();
    const quandoEvitar = (item.quando_evitar || []).join(", ").toLowerCase();
    const tagsString = (item.tags || []).join(", ").toLowerCase();
    return (
      titulo.includes(termo) ||
      descricao.includes(termo) ||
      descricaoLonga.includes(termo) ||
      recursos.includes(termo) ||
      quandoUsar.includes(termo) ||
      quandoEvitar.includes(termo) ||
      tagsString.includes(termo)
    );
  });
  exibirCards(cardsFiltrados);
  if (cardsFiltrados.length === 0) {
    document.querySelector(
      ".knowledge-cards"
    ).innerHTML = `<h2>📚 Grimório de Conhecimentos</h2>
      <p style="text-align: center; color: var(--tertiary-color);">
        Nenhum feitiço encontrado para "${termo}". Tente outro caminho entre as sombras.
      </p>`;
  }
}

// Inicialização
document.addEventListener("DOMContentLoaded", function () {
  exibirCards(cardsDataGlobal);
  document
    .getElementById("search-input")
    .addEventListener("input", filtrarCards);
});
