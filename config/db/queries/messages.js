import { pool } from "../pool.js";

export async function getAllMessages() {
  const { rows } =
    await pool.query(`SELECT m.*, u.first_name  AS auhtor_first_name, u.last_name AS author_last_name
    FROM messages m
    JOIN users u ON m.user_id = u.id
    ORDER BY m.created_at DESC`);
  return rows;
}

export async function getAllMessagesByEmail(email) {
  const { rows } = await pool.query(
    `SELECT m.*, u.first_name  AS auhtor_first_name, u.last_name AS author_last_name
    FROM messages m
    JOIN users u ON m.user_id = u.id
    WHERE u.email = $1
    ORDER BY m.created_at DESC`,
    [email],
  );
  return rows;
}

export async function insertMessage({ title, text, userId }) {
  await pool.query(
    `INSERT INTO messages (title, text, user_id) VALUES ($1, $2, $3)`,
    [title, text, userId],
  );
}

export async function deleteMessage(id) {
  await pool.query(`DELETE FROM messages WHERE id = $1`, [id]);
}
