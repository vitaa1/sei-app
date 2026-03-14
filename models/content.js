import database from "infra/database.js";

async function findAll() {
  const result = await database.query(
    "SELECT * FROM contents ORDER BY created_at DESC;"
  );
  return result.rows;
}

async function findById(id) {
  const result = await database.query({
    text: "SELECT * FROM contents WHERE id = $1 LIMIT 1;",
    values: [id],
  });
  return result.rows[0];
}

async function create({ title, body, owner_id }) {
  const result = await database.query({
    text: `
      INSERT INTO contents (title, body, owner_id)
      VALUES ($1, $2, $3)
      RETURNING id, title, body, owner_id, created_at;
    `,
    values: [title, body, owner_id],
  });
  return result.rows[0];
}

const content = {
  findAll,
  findById,
  create,
};

export default content;
