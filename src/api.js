// Todas as chamadas à API passam por este arquivo.

async function requisicao(caminho, opcoes = {}) {
  let resposta;

  try {
    resposta = await fetch(`/api${caminho}`, {
      ...opcoes,
      headers: {
        "Content-Type": "application/json",
        ...opcoes.headers,
      },
    });
  } catch {
    throw new Error(
      "Sem conexão com o servidor. Verifique se o frontend está rodando.",
    );
  }

  if (resposta.status === 204) return null;

  const dados = await resposta.json().catch(() => null);

  if (!resposta.ok) {
    throw new Error(
      dados?.erro ?? `A API não respondeu (erro ${resposta.status}).`,
    );
  }

  return dados;
}

// DOADORES
export const listarDoadores = () => requisicao("/doadores");

export const criarDoador = (doador) =>
  requisicao("/doadores", {
    method: "POST",
    body: JSON.stringify(doador),
  });

export const atualizarDoador = (id, doador) =>
  requisicao(`/doadores/${id}`, {
    method: "PUT",
    body: JSON.stringify(doador),
  });

export const excluirDoador = (id) =>
  requisicao(`/doadores/${id}`, {
    method: "DELETE",
  });

// ITENS
export const listarItens = () => requisicao("/itens");

// DOAÇÕES
export const listarDoacoes = () => requisicao("/doacoes");

export const registrarDoacao = (doacao) =>
  requisicao("/doacoes", {
    method: "POST",
    body: JSON.stringify(doacao),
  });

// SAÚDE DA API
export const verificarSaude = () => requisicao("/health");