import users from "models/users.js";
import { onError, NotFoundError } from "infra/errors.js";

export default async function handler(request, response) {
  try {
    if (request.method === "GET") {
      return await getHandler(request, response);
    }

    return response.status(405).json({ error: "Método não permitido." });
  } catch (error) {
    onError(error, response);
  }
}

async function getHandler(request, response) {
  const { username } = request.query;

  const user = await users.findOneByUsername(username);

  if (!user) {
    throw new NotFoundError({
      message: `Usuário "${username}" não encontrado.`,
      action: "Verifique o username e tente novamente.",
    });
  }

  // Remove o hash da senha antes de retornar
  const { password_hash, ...safeUser } = user;

  return response.status(200).json(safeUser);
}
