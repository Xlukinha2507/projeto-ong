
import './style.css'

document.querySelector('#app').innerHTML = `
  <main class="container">
    <h1>Projeto Mãos que Ajudam</h1>
<p>Transformando vidas através da solidariedade.</p>

    <div id="status">
      Verificando conexão com a API...
    </div>
  </main>
`

async function verificarAPI() {
  const status = document.querySelector('#status')

  try {
    const resposta = await fetch('/api/health')
    const dados = await resposta.json()

    if (resposta.ok && dados.status === 'ok') {
      status.textContent = 'Status da API: ok'
      status.className = 'sucesso'
    } else {
      throw new Error('API indisponível')
    }
  } catch (erro) {
    status.textContent = 'Status da API: erro'
    status.className = 'erro'
  }
}

verificarAPI()

