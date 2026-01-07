const {
  getZoneById,
  listZones,
  createZone,
  updateZone,
  setZoneActive
} = require('../services/zones.service');

const ZONE_TYPES = ['REGION', 'VILLE', 'QUARTIER'];

async function getPublicZones(req, res, next) {
  try {
    const zones = await listZones({ onlyActive: true });
    return res.json(zones);
  } catch (err) {
    return next(err);
  }
}

async function getAllZones(req, res, next) {
  try {
    const zones = await listZones({ onlyActive: false });
    return res.json(zones);
  } catch (err) {
    return next(err);
  }
}

async function createZoneController(req, res, next) {
  try {
    const { name, type, parent_zone_id } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    let zoneType = type || 'QUARTIER';
    if (!ZONE_TYPES.includes(zoneType)) {
      return res.status(400).json({ message: 'Invalid zone type' });
    }

    const zone = await createZone({
      name,
      type: zoneType,
      parent_zone_id: parent_zone_id || null
    });

    return res.status(201).json(zone);
  } catch (err) {
    return next(err);
  }
}

async function updateZoneController(req, res, next) {
  try {
    const { id } = req.params;
    const { name, type, parent_zone_id } = req.body;

    const existing = await getZoneById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Zone not found' });
    }

    let zoneType = type || existing.type || 'QUARTIER';
    if (!ZONE_TYPES.includes(zoneType)) {
      return res.status(400).json({ message: 'Invalid zone type' });
    }

    const updated = await updateZone(id, {
      name: name || existing.name,
      type: zoneType,
      parent_zone_id: parent_zone_id !== undefined ? parent_zone_id : existing.parent_zone_id
    });

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

async function setZoneActiveController(req, res, next) {
  try {
    const { id } = req.params;
    const { is_active } = req.body;

    const existing = await getZoneById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Zone not found' });
    }

    const updated = await setZoneActive(id, Boolean(is_active));
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getPublicZones,
  getAllZones,
  createZoneController,
  updateZoneController,
  setZoneActiveController
};
