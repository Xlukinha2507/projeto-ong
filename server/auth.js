import jwt from "jsonwebtoken";

export function autenticar(req, res, next) {
  const autorizacao = req.headers.authorization;

  // Verificar se o token foi enviado
  if (!autorizacao || !autorizacao.startsWith("Bearer ")) {
    return res.status(401).json({
      erro: "Acesso não autorizado. Token não informado.",
    });
  }

  const token = autorizacao.split(" ")[1];

  try {
    console.log(
      "JWT_SECRET carregado na validação:",
      !!process.env.JWT_SECRET
    );

    // Validar o token JWT
    const usuario = jwt.verify(token, process.env.JWT_SECRET);

    req.usuario = usuario;

    next();
  } catch (erro) {
    console.error("Erro na validação JWT:", erro.message);

    return res.status(401).json({
      erro: "Token inválido ou expirado.",
    });
  }
}