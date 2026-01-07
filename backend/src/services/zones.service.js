const pool = require('../config/db');

async function getZoneById(id) {
  const [rows] = await pool.query('SELECT * FROM zones WHERE id = ? LIMIT 1', [id]);
  return rows[0] || null;
}

async function listZones({ onlyActive = true } = {}) {
  let sql = 'SELECT * FROM zones';
  const params = [];

  if (onlyActive) {
    sql += ' WHERE is_active = 1';
  }

  sql += ' ORDER BY type, name';

  const [rows] = await pool.query(sql, params);
  return rows;
}

async function createZone({ name, type, parent_zone_id }) {
  const [result] = await pool.query(
    'INSERT INTO zones (name, type, parent_zone_id) VALUES (?, ?, ?)',
    [name, type || 'QUARTIER', parent_zone_id || null]
  );

  return getZoneById(result.insertId);
}

async function updateZone(id, { name, type, parent_zone_id }) {
  await pool.query(
    'UPDATE zones SET name = ?, type = ?, parent_zone_id = ? WHERE id = ?',
    [name, type || 'QUARTIER', parent_zone_id || null, id]
  );

  return getZoneById(id);
}

async function setZoneActive(id, isActive) {
  await pool.query('UPDATE zones SET is_active = ? WHERE id = ?', [isActive ? 1 : 0, id]);
  return getZoneById(id);
}

module.exports = {
  getZoneById,
  listZones,
  createZone,
  updateZone,
  setZoneActive
};
