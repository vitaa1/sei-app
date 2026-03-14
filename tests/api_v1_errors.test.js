/**
 * Teste de integração: Tratamento de erros da API
 * Verifica se a API retorna os status codes e mensagens corretos
 * para requisições inválidas.
 */

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

describe("Tratamento de erros da API", () => {
  describe("GET /api/v1/users/[username]", () => {
    it("deve retornar 404 para usuário inexistente", async () => {
      const response = await fetch(
        `${baseUrl}/api/v1/users/usuario-que-nao-existe`
      );

      expect(response.status).toBe(404);

      const body = await response.json();
      expect(body.name).toBe("NotFoundError");
      expect(body.message).toBeDefined();
      expect(body.action).toBeDefined();
    });
  });

  describe("POST /api/v1/users", () => {
    it("deve retornar 400 quando campos obrigatórios estão faltando", async () => {
      const response = await fetch(`${baseUrl}/api/v1/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "teste" }), // falta email e password
      });

      expect(response.status).toBe(400);

      const body = await response.json();
      expect(body.name).toBe("ValidationError");
    });
  });
});
