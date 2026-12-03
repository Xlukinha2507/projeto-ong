// Todas as chamadas à API passam por este arquivo.

const CHAVE_TOKEN = "token";

export function obterToken() {
  return localStorage.getItem(CHAVE_TOKEN);
}

export function salvarToken(token) {
  localStorage.setItem(CHAVE_TOKEN, token);
}

export function sair() {
  localStorage.removeItem(CHAVE_TOKEN);
}

async function requisicao(caminho, opcoes = {}) {
  let resposta;

  const token = obterToken();

  try {
    resposta = await fetch(`/api${caminho}`, {
      ...opcoes,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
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
    if (resposta.status === 401 && token) {
      sair();
      window.location.hash = "#/login";
    }

    throw new Error(
      dados?.erro ?? `A API não respondeu (erro ${resposta.status}).`,
    );
  }

  return dados;
}

// AUTENTICAÇÃO
export async function realizarLogin(email, senha) {
  const dados = await requisicao("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, senha }),
  });

  salvarToken(dados.token);

  return dados.usuario;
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