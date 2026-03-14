import database from "infra/database.js";

async function findAll() {
  const result = await database.query("SELECT * FROM users ORDER BY created_at DESC;");
  return result.rows;
}

async function findOneByUsername(username) {
  const result = await database.query({
    text: "SELECT * FROM users WHERE username = $1 LIMIT 1;",
    values: [username],
  });
  return result.rows[0];
}

async function create({ username, email, password_hash }) {
  const result = await database.query({
    text: `
      INSERT INTO users (username, email, password_hash)
      VALUES ($1, $2, $3)
      RETURNING id, username, email, created_at;
    `,
    values: [username, email, password_hash],
  });
  return result.rows[0];
}

const users = {
  findAll,
  findOneByUsername,
  create,
};

export default users;
