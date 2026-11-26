import { db } from "./database.js";

try {
  const [resultado] = await db.query("SELECT 1 AS teste");
  console.log("Conexão com MySQL funcionando!", resultado);
} catch (erro) {
  console.error("Erro ao conectar ao MySQL:", erro.message);
} finally {
  await db.end();
}