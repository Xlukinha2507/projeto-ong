import express from "express";
import { db } from "./database.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { autenticar } from "./auth.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// ==========================================
// LOGIN COM JWT
// ==========================================

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        erro: "Informe o e-mail e a senha.",
      });
    }

    const [usuarios] = await db.execute(
      `SELECT id_usuario, nome, email, senha_hash
       FROM usuario
       WHERE email = ?`,
      [email.trim()],
    );

    if (usuarios.length === 0) {
      return res.status(401).json({
        erro: "E-mail ou senha inválidos.",
      });
    }

    const usuario = usuarios[0];

    const senhaValida = await bcrypt.compare(
      senha,
      usuario.senha_hash,
    );

    if (!senhaValida) {
      return res.status(401).json({
        erro: "E-mail ou senha inválidos.",
      });
    }

    const token = jwt.sign(
      {
        id_usuario: usuario.id_usuario,
        nome: usuario.nome,
        email: usuario.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "8h",
      },
    );

    res.json({
      mensagem: "Login realizado com sucesso!",
      token,
      usuario: {
        id_usuario: usuario.id_usuario,
        nome: usuario.nome,
        email: usuario.email,
      },
    });
  } catch (erro) {
    console.error("Erro no login:", erro);

    res.status(500).json({
      erro: "Erro interno ao realizar login.",
    });
  }
});

// ==========================================
// PROTEGER ROTAS DA API
// ==========================================

app.use("/api", (req, res, next) => {
  if (
    req.path === "/health" ||
    req.path === "/auth/login"
  ) {
    return next();
  }

  return autenticar(req, res, next);
});

// ==========================================
// VERIFICAR API E BANCO DE DADOS
// ==========================================

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");

    res.json({
      status: "ok",
      banco: "ok",
      projeto: "Projeto Mãos que Ajudam",
    });
  } catch (erro) {
    console.error("Erro ao verificar banco:", erro.message);

    res.status(500).json({
      status: "erro",
      banco: "sem conexão",
    });
  }
});

// ==========================================
// PÁGINA INICIAL
// ==========================================

app.get("/", (req, res) => {
  res.json({
    message: "Bem-vindo à API do Projeto Mãos que Ajudam!",
  });
});

// ==========================================
// LISTAR DOADORES
// ==========================================

app.get("/api/doadores", async (req, res) => {
  try {
    const [doadores] = await db.query(
      "SELECT * FROM doador ORDER BY nome",
    );

    res.json(doadores);
  } catch (erro) {
    console.error(erro);

    res.status(500).json({
      erro: "Erro ao listar doadores.",
    });
  }
});

// ==========================================
// BUSCAR DOADOR POR ID
// ==========================================

app.get("/api/doadores/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "ID inválido.",
      });
    }

    const [doadores] = await db.execute(
      "SELECT * FROM doador WHERE id_doador = ?",
      [id],
    );

    if (doadores.length === 0) {
      return res.status(404).json({
        erro: "Doador não encontrado.",
      });
    }

    res.json(doadores[0]);
  } catch (erro) {
    console.error(erro);

    res.status(500).json({
      erro: "Erro ao buscar doador.",
    });
  }
});

// ==========================================
// CADASTRAR DOADOR
// ==========================================

app.post("/api/doadores", async (req, res) => {
  try {
    const { nome, email, telefone } = req.body;

    if (typeof nome !== "string" || !nome.trim()) {
      return res.status(400).json({
        erro: "Nome é obrigatório.",
      });
    }

    const [resultado] = await db.execute(
      `INSERT INTO doador (nome, email, telefone)
       VALUES (?, ?, ?)`,
      [
        nome.trim(),
        email?.trim() || null,
        telefone?.trim() || null,
      ],
    );

    const [novoDoador] = await db.execute(
      "SELECT * FROM doador WHERE id_doador = ?",
      [resultado.insertId],
    );

    res.status(201).json(novoDoador[0]);
  } catch (erro) {
    if (erro.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        erro: "Este e-mail já está cadastrado.",
      });
    }

    console.error(erro);

    res.status(500).json({
      erro: "Erro ao cadastrar doador.",
    });
  }
});

// ==========================================
// EDITAR DOADOR
// ==========================================

app.put("/api/doadores/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nome, email, telefone } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "ID inválido.",
      });
    }

    if (typeof nome !== "string" || !nome.trim()) {
      return res.status(400).json({
        erro: "Nome é obrigatório.",
      });
    }

    const [resultado] = await db.execute(
      `UPDATE doador
       SET nome = ?, email = ?, telefone = ?
       WHERE id_doador = ?`,
      [
        nome.trim(),
        email?.trim() || null,
        telefone?.trim() || null,
        id,
      ],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        erro: "Doador não encontrado.",
      });
    }

    const [doador] = await db.execute(
      "SELECT * FROM doador WHERE id_doador = ?",
      [id],
    );

    res.json(doador[0]);
  } catch (erro) {
    if (erro.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        erro: "Este e-mail já está cadastrado.",
      });
    }

    console.error(erro);

    res.status(500).json({
      erro: "Erro ao atualizar doador.",
    });
  }
});

// ==========================================
// EXCLUIR DOADOR
// ==========================================

app.delete("/api/doadores/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "ID inválido.",
      });
    }

    const [resultado] = await db.execute(
      "DELETE FROM doador WHERE id_doador = ?",
      [id],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        erro: "Doador não encontrado.",
      });
    }

    res.status(204).end();
  } catch (erro) {
    if (erro.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(409).json({
        erro: "Doador possui doações registradas e não pode ser excluído.",
      });
    }

    console.error(erro);

    res.status(500).json({
      erro: "Erro ao excluir doador.",
    });
  }
});

// ==========================================
// LISTAR ITENS
// ==========================================

app.get("/api/itens", async (req, res) => {
  try {
    const [itens] = await db.query(`
      SELECT
        i.id_item,
        i.nome,
        i.quantidade,
        i.unidade,
        c.nome AS categoria
      FROM item i
      INNER JOIN categoria c
        ON i.id_categoria = c.id_categoria
      ORDER BY c.nome, i.nome
    `);

    res.json(itens);
  } catch (erro) {
    console.error(erro);

    res.status(500).json({
      erro: "Erro ao listar itens.",
    });
  }
});

// ==========================================
// LISTAR DOAÇÕES
// ==========================================

app.get("/api/doacoes", async (req, res) => {
  try {
    const [doacoes] = await db.query(`
      SELECT
        d.id_doacao,
        d.id_doador,
        DATE_FORMAT(d.data_doacao, '%Y-%m-%d') AS data_doacao,
        d.descricao AS observacao,
        doador.nome AS nome_doador
      FROM doacao d
      INNER JOIN doador
        ON d.id_doador = doador.id_doador
      ORDER BY d.data_doacao DESC, d.id_doacao DESC
    `);

    const [itens] = await db.query(`
      SELECT
        di.id_doacao,
        i.id_item,
        i.nome,
        i.unidade,
        di.quantidade
      FROM doacao_item di
      INNER JOIN item i
        ON di.id_item = i.id_item
      ORDER BY i.nome
    `);

    const resultado = doacoes.map((doacao) => ({
      ...doacao,
      doador: {
        nome: doacao.nome_doador,
      },
      itens: itens
        .filter((item) => item.id_doacao === doacao.id_doacao)
        .map(({ id_doacao, ...item }) => item),
    }));

    res.json(resultado);
  } catch (erro) {
    console.error("Erro ao listar doações:", erro);

    res.status(500).json({
      erro: "Erro ao listar doações.",
    });
  }
});

// ==========================================
// BUSCAR DOAÇÃO POR ID
// ==========================================

app.get("/api/doacoes/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "ID inválido.",
      });
    }

    const [doacoes] = await db.execute(
      `SELECT
        d.id_doacao,
        d.id_doador,
        DATE_FORMAT(d.data_doacao, '%Y-%m-%d') AS data_doacao,
        d.descricao AS observacao,
        doador.nome AS nome_doador
      FROM doacao d
      INNER JOIN doador
        ON d.id_doador = doador.id_doador
      WHERE d.id_doacao = ?`,
      [id],
    );

    if (doacoes.length === 0) {
      return res.status(404).json({
        erro: "Doação não encontrada.",
      });
    }

    const [itens] = await db.execute(
      `SELECT
        i.id_item,
        i.nome,
        i.unidade,
        di.quantidade
      FROM doacao_item di
      INNER JOIN item i
        ON di.id_item = i.id_item
      WHERE di.id_doacao = ?
      ORDER BY i.nome`,
      [id],
    );

    const doacao = {
      ...doacoes[0],
      doador: {
        nome: doacoes[0].nome_doador,
      },
      itens,
    };

    res.json(doacao);
  } catch (erro) {
    console.error("Erro ao buscar doação:", erro);

    res.status(500).json({
      erro: "Erro ao buscar doação.",
    });
  }
});

// ==========================================
// REGISTRAR DOAÇÃO
// ==========================================

app.post("/api/doacoes", async (req, res) => {
  const { id_doador, data_doacao, observacao, itens } = req.body;

  if (!Number.isInteger(Number(id_doador)) || Number(id_doador) <= 0) {
    return res.status(400).json({
      erro: "Selecione um doador válido.",
    });
  }

  const dataValida =
  typeof data_doacao === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(data_doacao) &&
  !Number.isNaN(Date.parse(`${data_doacao}T00:00:00Z`)) &&
  new Date(`${data_doacao}T00:00:00Z`).toISOString().slice(0, 10) === data_doacao;

if (!dataValida) {
  return res.status(400).json({
    erro: "Informe uma data válida.",
  });
}

  if (!Array.isArray(itens) || itens.length === 0) {
    return res.status(400).json({
      erro: "Adicione pelo menos um item à doação.",
    });
  }

  const itensInvalidos = itens.some(
    (item) =>
      !Number.isInteger(Number(item.id_item)) ||
      Number(item.id_item) <= 0 ||
      !Number.isInteger(Number(item.quantidade)) ||
      Number(item.quantidade) <= 0,
  );

  if (itensInvalidos) {
    return res.status(400).json({
      erro: "Verifique os itens e suas quantidades.",
    });
  }

  const idsItens = itens.map((item) => Number(item.id_item));

  if (new Set(idsItens).size !== idsItens.length) {
    return res.status(400).json({
      erro: "Não adicione o mesmo item mais de uma vez.",
    });
  }

  let conexao;

  try {
    conexao = await db.getConnection();

    await conexao.beginTransaction();

    // Verificar se o doador existe
    const [doadores] = await conexao.execute(
      "SELECT id_doador FROM doador WHERE id_doador = ?",
      [Number(id_doador)],
    );

    if (doadores.length === 0) {
      await conexao.rollback();

      return res.status(404).json({
        erro: "Doador não encontrado.",
      });
    }

    // Verificar se todos os itens existem
    const placeholders = idsItens.map(() => "?").join(",");

    const [itensExistentes] = await conexao.execute(
      `SELECT id_item FROM item WHERE id_item IN (${placeholders})`,
      idsItens,
    );

    if (itensExistentes.length !== idsItens.length) {
      await conexao.rollback();

      return res.status(400).json({
        erro: "Um ou mais itens selecionados não existem.",
      });
    }

    // Cadastrar a doação
    const [resultado] = await conexao.execute(
      `INSERT INTO doacao
        (id_doador, data_doacao, descricao)
       VALUES (?, ?, ?)`,
      [
        Number(id_doador),
        data_doacao,
        typeof observacao === "string" ? observacao.trim() || null : null,
      ],
    );

    const idDoacao = resultado.insertId;

    // Cadastrar os itens relacionados à doação
    for (const item of itens) {
      await conexao.execute(
        `INSERT INTO doacao_item
          (id_doacao, id_item, quantidade)
         VALUES (?, ?, ?)`,
        [
          idDoacao,
          Number(item.id_item),
          Number(item.quantidade),
        ],
      );
    }

    await conexao.commit();

    res.status(201).json({
      mensagem: "Doação registrada com sucesso!",
      id_doacao: idDoacao,
    });
  } catch (erro) {
    if (conexao) {
      await conexao.rollback();
    }

    console.error("Erro ao registrar doação:", erro);

    res.status(500).json({
      erro: "Erro ao registrar doação.",
    });
  } finally {
    if (conexao) {
      conexao.release();
    }
  }
});

// ==========================================
// INICIAR SERVIDOR
// ==========================================

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});