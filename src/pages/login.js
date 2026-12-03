import { realizarLogin } from "../api.js";
import { mostrarMensagem } from "../ui.js";

export async function telaLogin(app) {
  app.innerHTML = `
    <section class="cartao login">
      <h1>Acesso ao sistema</h1>
      <p>Entre com suas credenciais de voluntário.</p>

      <form id="form-login">
        <label>
          E-mail
          <input
            type="email"
            name="email"
            autocomplete="username"
            required
          />
        </label>

        <label>
          Senha
          <input
            type="password"
            name="senha"
            autocomplete="current-password"
            required
          />
        </label>

        <button type="submit">Entrar</button>

        <p id="msg-login" class="mensagem" role="status" hidden></p>
      </form>
    </section>
  `;

  const form = app.querySelector("#form-login");
  const botao = form.querySelector('button[type="submit"]');
  const mensagem = app.querySelector("#msg-login");

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const dados = Object.fromEntries(new FormData(form));

    botao.disabled = true;
    mensagem.hidden = true;

    try {
      await realizarLogin(dados.email, dados.senha);

      window.location.hash = "#/doadores";
    } catch (erro) {
      mostrarMensagem(mensagem, erro.message, "erro");
    } finally {
      botao.disabled = false;
    }
  });
}