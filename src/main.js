import "./style.css";

import {
  obterToken,
  sair,
  verificarSaude,
} from "./api.js";

import { telaLogin } from "./pages/login.js";
import { telaDoadores } from "./pages/doadores.js";
import {
  telaDoacoes,
  telaNovaDoacao,
} from "./pages/doacoes.js";

const app = document.querySelector("#app");

const rotas = {
  "#/login": telaLogin,
  "#/doadores": telaDoadores,
  "#/doacoes/nova": telaNovaDoacao,
  "#/doacoes": telaDoacoes,
};

function navegar() {
  const hash = location.hash || "#/login";
  const autenticado = Boolean(obterToken());

  if (!autenticado && hash !== "#/login") {
    location.hash = "#/login";
    return;
  }

  if (autenticado && hash === "#/login") {
    location.hash = "#/doadores";
    return;
  }

  const rota = rotas[hash] ? hash : "#/login";

  const nav = document.querySelector("nav");

  if (nav) {
    nav.hidden = !autenticado;
  }

  const botaoSair = document.querySelector("#botao-sair");

  if (botaoSair) {
    botaoSair.hidden = !autenticado;
  }

  for (const link of document.querySelectorAll("nav a")) {
    if (link.getAttribute("href") === rota) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  rotas[rota](app);
}

window.addEventListener("hashchange", navegar);

document.querySelector("#botao-sair")?.addEventListener("click", () => {
  sair();
  location.hash = "#/login";
});

navegar();

const statusApi = document.querySelector("#status-api");

if (statusApi) {
  verificarSaude()
    .then((saude) => {
      statusApi.textContent = `${saude.status}, banco: ${saude.banco}`;
    })
    .catch(() => {
      statusApi.textContent = "fora do ar";
    });
}