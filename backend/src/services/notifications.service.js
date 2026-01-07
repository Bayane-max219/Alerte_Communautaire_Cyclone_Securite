function simulateEmailNotification(to, subject, body) {
  console.log('[SIMULATED EMAIL]', { to, subject, body });
}

function simulateSmsNotification(phone, message) {
  console.log('[SIMULATED SMS]', { phone, message });
}

function notifyAlertValidated(alert) {
  const subject = `Alerte validee - ${alert.type} (${alert.level})`;
  const body = `Une alerte a été validée pour la zone ${alert.zone_name} : ${alert.description}`;

  simulateEmailNotification('citoyens@zone-' + alert.zone_id + '.local', subject, body);
  simulateSmsNotification('0000000000', `${alert.type} (${alert.level}) sur ${alert.zone_name}`);
}

module.exports = {
  simulateEmailNotification,
  simulateSmsNotification,
  notifyAlertValidated
};
