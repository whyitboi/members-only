import { pool } from "../pool";

export async function getUserByEmail(email) {
  const { rows } = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);
  return rows[0];
}

export async function insertUser({ first_name, last_name, email }, password) {
  await pool.query(
    "INSERT INTO users (first_name, last_name, email, password, role) VALUES ($1, $2, $3, $4, $5)",
    [first_name, last_name, email, password, "user"],
  );
}
