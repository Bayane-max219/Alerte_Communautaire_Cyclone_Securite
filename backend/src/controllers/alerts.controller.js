const {
  createAlert,
  getAlertById,
  listAlerts,
  listAlertsByUser,
  updateAlert,
  deleteAlert,
  validateAlertAsOwner
} = require('../services/alerts.service');
const { getZoneById } = require('../services/zones.service');
const { emitAlertToZone } = require('../sockets');
const { verifyAccessToken } = require('../utils/jwt');

const ALERT_TYPES = ['CYCLONE', 'PLUIE', 'INONDATION', 'SECURITE'];
const ALERT_LEVELS = ['INFORMATION', 'VIGILANCE', 'DANGER'];

async function createAlertController(req, res, next) {
  try {
    const { type, level, zone_id, description } = req.body;

    if (!type || !level || !zone_id || !description) {
      return res.status(400).json({ message: 'type, level, zone_id and description are required' });
    }

    if (!ALERT_TYPES.includes(type)) {
      return res.status(400).json({ message: 'Invalid alert type' });
    }

    if (!ALERT_LEVELS.includes(level)) {
      return res.status(400).json({ message: 'Invalid alert level' });
    }

    const zone = await getZoneById(zone_id);
    if (!zone || !zone.is_active) {
      return res.status(400).json({ message: 'Invalid or inactive zone' });
    }

    const alert = await createAlert({
      type,
      level,
      zone_id,
      description,
      created_by: req.user.id
    });

    emitAlertToZone(zone_id, 'alert_created', alert);

    return res.status(201).json(alert);
  } catch (err) {
    return next(err);
  }
}

async function listPublicAlertsController(req, res, next) {
  try {
    const { type, level, zone_id } = req.query;

    const filters = {
      status: 'VALIDEE',
      type: type || undefined,
      level: level || undefined,
      zone_id: zone_id || undefined
    };

    const alerts = await listAlerts(filters);
    return res.json(alerts);
  } catch (err) {
    return next(err);
  }
}

async function getAlertDetailsController(req, res, next) {
  try {
    const { id } = req.params;

    // Attach user from Authorization header if present (optional auth)
    if (!req.user) {
      const authHeader = req.headers['authorization'] || '';
      const [scheme, token] = authHeader.split(' ');

      if (scheme === 'Bearer' && token) {
        try {
          req.user = verifyAccessToken(token);
        } catch (e) {
          // Ignore invalid token here: treat as unauthenticated for public access
          req.user = undefined;
        }
      }
    }

    const alert = await getAlertById(id);
    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    if (alert.status !== 'VALIDEE') {
      if (!req.user) {
        return res.status(404).json({ message: 'Alert not found' });
      }

      const isOwner = req.user.id === alert.created_by;
      const isModeratorOrAdmin = ['MODERATEUR', 'ADMIN'].includes(req.user.role);

      if (!isOwner && !isModeratorOrAdmin) {
        return res.status(404).json({ message: 'Alert not found' });
      }
    }

    return res.json(alert);
  } catch (err) {
    return next(err);
  }
}

async function listMyAlertsController(req, res, next) {
  try {
    const alerts = await listAlertsByUser(req.user.id);
    return res.json(alerts);
  } catch (err) {
    return next(err);
  }
}

async function updateMyAlertController(req, res, next) {
  try {
    const { id } = req.params;
    const { type, level, zone_id, description } = req.body;

    if (!type || !level || !zone_id || !description) {
      return res.status(400).json({ message: 'type, level, zone_id and description are required' });
    }

    if (!ALERT_TYPES.includes(type)) {
      return res.status(400).json({ message: 'Invalid alert type' });
    }

    if (!ALERT_LEVELS.includes(level)) {
      return res.status(400).json({ message: 'Invalid alert level' });
    }

    const zone = await getZoneById(zone_id);
    if (!zone || !zone.is_active) {
      return res.status(400).json({ message: 'Invalid or inactive zone' });
    }

    const updated = await updateAlert(id, req.user.id, { type, level, zone_id, description });

    if (!updated) {
      return res.status(404).json({ message: 'Alert not found or not owned by user' });
    }

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

async function deleteMyAlertController(req, res, next) {
  try {
    const { id } = req.params;

    const deleted = await deleteAlert(id, req.user.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Alert not found or not owned by user' });
    }

    return res.status(204).end();
  } catch (err) {
    return next(err);
  }
}

async function validateMyAlertController(req, res, next) {
  try {
    const { id } = req.params;

    const updated = await validateAlertAsOwner(id, req.user.id);

    if (!updated) {
      return res.status(404).json({ message: 'Alert not found or not owned by user' });
    }

    if (updated.status === 'VALIDEE') {
      emitAlertToZone(updated.zone_id, 'alert_validated', updated);
    }

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createAlertController,
  listPublicAlertsController,
  getAlertDetailsController,
  listMyAlertsController,
  updateMyAlertController,
  deleteMyAlertController,
  validateMyAlertController
};
