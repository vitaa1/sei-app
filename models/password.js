import crypto from "node:crypto";

function hash(password) {
  // Usando crypto nativo do Node — sem dependência externa por enquanto.
  // Em produção, considere usar bcrypt ou argon2.
  return crypto.createHash("sha256").update(password).digest("hex");
}

function compare(plain, hashed) {
  const hashedInput = hash(plain);
  return hashedInput === hashed;
}

const password = {
  hash,
  compare,
};

export default password;
