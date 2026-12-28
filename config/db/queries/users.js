export async function insertUser({ first_name, last_name, email }, password) {
  await pool.query(
    "INSERT INTO users (first_name, last_name, email, password, role) VALUES ($1, $2, $3, $4, $5)",
    [first_name, last_name, email, password, "user"],
  );
}
