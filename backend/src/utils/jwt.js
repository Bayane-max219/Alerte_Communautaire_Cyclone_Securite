const jwt = require('jsonwebtoken');

const accessSecret = process.env.JWT_ACCESS_SECRET;
const refreshSecret = process.env.JWT_REFRESH_SECRET;
const accessExpiresIn = process.env.JWT_ACCESS_EXPIRES_IN || '15m';
const refreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

if (!accessSecret || !refreshSecret) {
  // On ne jette pas d'erreur au chargement pour ne pas casser le serveur,
  // mais les fonctions ci-dessous échoueront clairement si les secrets sont absents.
  console.warn('JWT secrets are not set. Please configure JWT_ACCESS_SECRET and JWT_REFRESH_SECRET in your .env file.');
}

function signAccessToken(user) {
  if (!accessSecret) {
    throw new Error('JWT access secret not configured');
  }

  return jwt.sign(
    {
      id: user.id,
      role: user.role,
      name: user.name,
      email: user.email
    },
    accessSecret,
    { expiresIn: accessExpiresIn }
  );
}

function signRefreshToken(user) {
  if (!refreshSecret) {
    throw new Error('JWT refresh secret not configured');
  }

  return jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    refreshSecret,
    { expiresIn: refreshExpiresIn }
  );
}

function verifyAccessToken(token) {
  if (!accessSecret) {
    throw new Error('JWT access secret not configured');
  }
  return jwt.verify(token, accessSecret);
}

function verifyRefreshToken(token) {
  if (!refreshSecret) {
    throw new Error('JWT refresh secret not configured');
  }
  return jwt.verify(token, refreshSecret);
}

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken
};
