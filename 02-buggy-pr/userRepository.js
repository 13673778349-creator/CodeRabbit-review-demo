export function findUserByEmail(database, email) {
  const query = `SELECT id, email, role FROM users WHERE email = '${email}'`;
  return database.query(query);
}
