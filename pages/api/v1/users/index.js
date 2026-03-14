import users from "models/users.js";
import password from "models/password.js";
import { onError, ValidationError } from "infra/errors.js";

export default async function handler(request, response) {
  try {
    if (request.method === "GET") {
      return await getHandler(request, response);
    }

    if (request.method === "POST") {
      return await postHandler(request, response);
    }

    return response.status(405).json({ error: "Método não permitido." });
  } catch (error) {
    onError(error, response);
  }
}

async function getHandler(request, response) {
  const allUsers = await users.findAll();

  // Nunca retorne password_hash para o cliente
  const safeUsers = allUsers.map(({ password_hash, ...rest }) => rest);

  return response.status(200).json(safeUsers);
}

async function postHandler(request, response) {
  const { username, email, password: plainPassword } = request.body;

  if (!username || !email || !plainPassword) {
    throw new ValidationError({
      message: "Os campos username, email e password são obrigatórios.",
      action: "Preencha todos os campos e tente novamente.",
    });
  }

  const password_hash = password.hash(plainPassword);
  const newUser = await users.create({ username, email, password_hash });

  return response.status(201).json(newUser);
}
