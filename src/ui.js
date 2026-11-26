// Funções de apoio usadas pelas telas do sistema.

// Cria elementos HTML e adiciona seus atributos e conteúdos.
export function el(tag, atributos = {}, ...filhos) {
  const elemento = document.createElement(tag);

  for (const [nome, valor] of Object.entries(atributos)) {
    if (nome.startsWith("on")) {
      elemento.addEventListener(nome.slice(2), valor);
    } else {
      elemento.setAttribute(nome, valor);
    }
  }

  elemento.append(
    ...filhos.filter((filho) => filho !== null && filho !== undefined),
  );

  return elemento;
}

// Mostra mensagens de sucesso ou erro.
export function mostrarMensagem(caixa, texto, tipo = "sucesso") {
  caixa.textContent = texto;
  caixa.className = `mensagem ${tipo}`;
  caixa.hidden = false;
}

// Esconde mensagens.
export function esconderMensagem(caixa) {
  caixa.hidden = true;
}

// Cria um item de lista para estados de carregamento ou lista vazia.
export function estado(texto) {
  return el("li", { class: "estado" }, texto);
}

// Converte uma data AAAA-MM-DD para DD/MM/AAAA.
export function formatarData(data) {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

// Retorna a data atual no formato AAAA-MM-DD.
export function hoje() {
  const agora = new Date();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");

  return `${agora.getFullYear()}-${mes}-${dia}`;
}