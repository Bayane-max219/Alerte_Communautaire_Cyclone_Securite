const {
  listUsers,
  updateUserRole,
  toggleUserActive
} = require('../services/users.service');

const ROLES = ['CITOYEN', 'CONTRIBUTEUR', 'MODERATEUR', 'ADMIN'];

async function listUsersController(req, res, next) {
  try {
    const users = await listUsers();
    return res.json(users);
  } catch (err) {
    return next(err);
  }
}

async function updateUserRoleController(req, res, next) {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!role || !ROLES.includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    await updateUserRole(id, role);
    return res.json({ message: 'Role updated' });
  } catch (err) {
    return next(err);
  }
}

async function toggleUserActiveController(req, res, next) {
  try {
    const { id } = req.params;
    const { is_active } = req.body;

    const active = Boolean(is_active);

    await toggleUserActive(id, active);
    return res.json({ message: 'User status updated' });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listUsersController,
  updateUserRoleController,
  toggleUserActiveController
};
