import { pool } from "../pool.js";

export async function getAllMessages() {
  const { rows } = await pool.quer(`SELECT m.*, u.first_name  
    FROM messages m
    JOIN users u ON m.user_id = u.id
    ORDER BY m.created_at DESC`);
}

export async function insertMessage({ title, text, userId }) {
  await pool.query(
    `INSERT INTO messages (title, text, user_id) VALUES ($1, $2, $3)`,
    [{ title }, { text }, { userId }],
  );
}

export async function deleteMessage(id) {
  try {
    await pool.query(`DELETE FROM messages WHERE id = $1`, [id]);
  } catch (error) {
    throw error;
  }
}
