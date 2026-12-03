import bcrypt from "bcryptjs";

const senha = "conectadoa123";

const hash = "$2b$10$PJp/q/QGmu.EJIkB8X2t4u42fLroamcnDqNznOzmtGEkL.EL8/Ouq";

console.log("Resultado:", await bcrypt.compare(senha, hash));