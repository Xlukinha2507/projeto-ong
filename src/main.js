import "./style.css";

import { verificarSaude } from "./api.js";
import { telaDoadores } from "./pages/doadores.js";
import { telaDoacoes, telaNovaDoacao } from "./pages/doacoes.js";

const app = document.querySelector("#app");

// Rotas disponíveis no sistema.
const rotas = {
  "#/doadores": telaDoadores,
  "#/doacoes/nova": telaNovaDoacao,
  "#/doacoes": telaDoacoes,
};

// Controla a navegação entre as telas.
function navegar() {
  const rota = rotas[location.hash] ? location.hash : "#/doadores";

  for (const link of document.querySelectorAll("nav a")) {
    if (link.getAttribute("href") === rota) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  rotas[rota](app);
}

// Detecta quando o usuário troca de tela.
window.addEventListener("hashchange", navegar);

navegar();

// Verifica se a API e o banco estão funcionando.
const statusApi = document.querySelector("#status-api");

verificarSaude()
  .then((saude) => {
    statusApi.textContent = `${saude.status}, banco: ${saude.banco}`;
  })
  .catch(() => {
    statusApi.textContent = "fora do ar";
  });