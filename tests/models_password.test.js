/**
 * Teste unitário: models/password.js
 * Não precisa do banco de dados — testa lógica pura.
 */

import password from "models/password.js";

describe("models/password", () => {
  describe("hash()", () => {
    it("deve retornar uma string diferente da senha original", () => {
      const plain = "minha-senha-123";
      const hashed = password.hash(plain);

      expect(hashed).not.toBe(plain);
      expect(typeof hashed).toBe("string");
      expect(hashed.length).toBeGreaterThan(0);
    });

    it("deve gerar o mesmo hash para a mesma senha", () => {
      const plain = "senha-consistente";
      expect(password.hash(plain)).toBe(password.hash(plain));
    });

    it("deve gerar hashes diferentes para senhas diferentes", () => {
      expect(password.hash("senha-a")).not.toBe(password.hash("senha-b"));
    });
  });

  describe("compare()", () => {
    it("deve retornar true quando a senha bate com o hash", () => {
      const plain = "senha-correta";
      const hashed = password.hash(plain);

      expect(password.compare(plain, hashed)).toBe(true);
    });

    it("deve retornar false quando a senha não bate com o hash", () => {
      const hashed = password.hash("senha-correta");

      expect(password.compare("senha-errada", hashed)).toBe(false);
    });
  });
});
