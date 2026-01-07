const pool = require('../config/db');

async function createAlert({ type, level, zone_id, description, created_by }) {
  const [result] = await pool.query(
    'INSERT INTO alerts (type, level, zone_id, description, created_by) VALUES (?, ?, ?, ?, ?)',
    [type, level, zone_id, description, created_by]
  );

  return getAlertById(result.insertId);
}

async function getAlertById(id) {
  const [rows] = await pool.query(
    `SELECT a.*, z.name AS zone_name, z.type AS zone_type
     FROM alerts a
     JOIN zones z ON a.zone_id = z.id
     WHERE a.id = ?
     LIMIT 1`,
    [id]
  );

  return rows[0] || null;
}

async function listAlerts({ status = 'VALIDEE', type, level, zone_id } = {}) {
  let sql =
    `SELECT a.*, z.name AS zone_name, z.type AS zone_type
     FROM alerts a
     JOIN zones z ON a.zone_id = z.id
     WHERE 1=1`;

  const params = [];

  if (status) {
    sql += ' AND a.status = ?';
    params.push(status);
  }

  if (type) {
    sql += ' AND a.type = ?';
    params.push(type);
  }

  if (level) {
    sql += ' AND a.level = ?';
    params.push(level);
  }

  if (zone_id) {
    sql += ' AND a.zone_id = ?';
    params.push(zone_id);
  }

  sql += ' ORDER BY a.created_at DESC';

  const [rows] = await pool.query(sql, params);
  return rows;
}

async function updateAlert(alertId, userId, { type, level, zone_id, description }) {
  const [result] = await pool.query(
    `UPDATE alerts
     SET type = ?, level = ?, zone_id = ?, description = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ? AND created_by = ?`,
    [type, level, zone_id, description, alertId, userId]
  );

  if (result.affectedRows === 0) {
    return null;
  }

  return getAlertById(alertId);
}

async function deleteAlert(alertId, userId) {
  const [result] = await pool.query(
    'DELETE FROM alerts WHERE id = ? AND created_by = ?',
    [alertId, userId]
  );

  return result.affectedRows > 0;
}

async function validateAlertAsOwner(alertId, userId) {
  const [result] = await pool.query(
    `UPDATE alerts
     SET status = 'VALIDEE', validated_by = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ? AND created_by = ? AND status = 'EN_ATTENTE'`,
    [userId, alertId, userId]
  );

  if (result.affectedRows === 0) {
    return null;
  }

  return getAlertById(alertId);
}

async function listAlertsByUser(userId) {
  const [rows] = await pool.query(
    `SELECT a.*, z.name AS zone_name, z.type AS zone_type
     FROM alerts a
     JOIN zones z ON a.zone_id = z.id
     WHERE a.created_by = ?
     ORDER BY a.created_at DESC`,
    [userId]
  );

  return rows;
}

async function listPendingAlerts() {
  const [rows] = await pool.query(
    `SELECT a.*, z.name AS zone_name, z.type AS zone_type
     FROM alerts a
     JOIN zones z ON a.zone_id = z.id
     WHERE a.status = 'EN_ATTENTE'
     ORDER BY a.created_at ASC`
  );

  return rows;
}

async function reviewAlert(alertId, moderatorId, decision, comment) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [rows] = await connection.query('SELECT * FROM alerts WHERE id = ? FOR UPDATE', [alertId]);
    const alert = rows[0];

    if (!alert) {
      throw Object.assign(new Error('Alert not found'), { status: 404 });
    }

    await connection.query(
      'UPDATE alerts SET status = ?, validated_by = ? WHERE id = ?',
      [decision, moderatorId, alertId]
    );

    await connection.query(
      'INSERT INTO alert_reviews (alert_id, moderator_id, decision, comment) VALUES (?, ?, ?, ?)',
      [alertId, moderatorId, decision, comment || null]
    );

    await connection.commit();

    const updated = await getAlertById(alertId);
    return updated;
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

module.exports = {
  createAlert,
  getAlertById,
  listAlerts,
  listAlertsByUser,
  listPendingAlerts,
  reviewAlert,
  updateAlert,
  deleteAlert,
  validateAlertAsOwner
};
