import database from "infra/database.js";

export default async function status(request, response) {
  if (request.method !== "GET") {
    return response.status(405).json({ error: "Método não permitido." });
  }

  try {
    const dbResult = await database.query("SELECT version();");
    const dbVersion = dbResult.rows[0].version;

    return response.status(200).json({
      status: "ok",
      updated_at: new Date().toISOString(),
      dependencies: {
        database: {
          version: dbVersion,
          status: "ok",
        },
      },
    });
  } catch (error) {
    console.error("Erro no endpoint de status:", error);
    return response.status(500).json({
      status: "error",
      message: "Não foi possível conectar ao banco de dados.",
    });
  }
}
