const pool = require('../config/db');

async function findUserByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
  return rows[0] || null;
}

async function getUserById(id) {
  const [rows] = await pool.query('SELECT id, name, email, role, is_active, created_at, updated_at FROM users WHERE id = ? LIMIT 1', [id]);
  return rows[0] || null;
}

async function createUser({ name, email, password, role }) {
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name, email, password, role]
  );

  return {
    id: result.insertId,
    name,
    email,
    role
  };
}

async function listUsers() {
  const [rows] = await pool.query('SELECT id, name, email, role, is_active, created_at, updated_at FROM users ORDER BY created_at DESC');
  return rows;
}

async function updateUserRole(userId, role) {
  await pool.query('UPDATE users SET role = ? WHERE id = ?', [role, userId]);
}

async function toggleUserActive(userId, isActive) {
  await pool.query('UPDATE users SET is_active = ? WHERE id = ?', [isActive ? 1 : 0, userId]);
}

module.exports = {
  findUserByEmail,
  getUserById,
  createUser,
  listUsers,
  updateUserRole,
  toggleUserActive
};
