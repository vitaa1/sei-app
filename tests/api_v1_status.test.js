/**
 * Teste de integração: GET /api/v1/status
 * Verifica se a API consegue se comunicar com o banco de dados.
 *
 * Para rodar: npm test
 * Requisito: banco de dados deve estar rodando (docker-compose up database)
 */

describe("GET /api/v1/status", () => {
  it("deve retornar status 200 com informações do banco", async () => {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const response = await fetch(`${baseUrl}/api/v1/status`);

    expect(response.status).toBe(200);

    const body = await response.json();

    expect(body.status).toBe("ok");
    expect(body.updated_at).toBeDefined();
    expect(body.dependencies.database.status).toBe("ok");
    expect(body.dependencies.database.version).toContain("PostgreSQL");
  });
});
