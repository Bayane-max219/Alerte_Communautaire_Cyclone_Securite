const { listPendingAlerts, reviewAlert } = require('../services/alerts.service');
const { emitAlertToZone } = require('../sockets');
const { notifyAlertValidated } = require('../services/notifications.service');

const REVIEW_DECISIONS = ['VALIDEE', 'REJETEE'];

async function listPendingAlertsController(req, res, next) {
  try {
    const alerts = await listPendingAlerts();
    return res.json(alerts);
  } catch (err) {
    return next(err);
  }
}

async function reviewAlertController(req, res, next) {
  try {
    const { id } = req.params;
    const { decision, comment } = req.body;

    if (!decision || !REVIEW_DECISIONS.includes(decision)) {
      return res.status(400).json({ message: 'Invalid decision' });
    }

    const updated = await reviewAlert(id, req.user.id, decision, comment);

    if (updated.status === 'VALIDEE') {
      emitAlertToZone(updated.zone_id, 'alert_validated', updated);
      notifyAlertValidated(updated);
    }

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listPendingAlertsController,
  reviewAlertController
};
