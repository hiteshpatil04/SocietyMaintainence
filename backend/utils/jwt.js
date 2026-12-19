
const jwt = require('jsonwebtoken');

const getAccessSecret = () => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing in backend .env');
  }
  return process.env.JWT_SECRET;
};

const getRefreshSecret = () => {
  if (!process.env.REFRESH_TOKEN_SECRET) {
    throw new Error('REFRESH_TOKEN_SECRET is missing in backend .env');
  }
  return process.env.REFRESH_TOKEN_SECRET;
};

const signAccessToken = (userId, role) =>
  jwt.sign(
    { id: userId, role },
    getAccessSecret(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

const signRefreshToken = (userId) =>
  jwt.sign(
    { id: userId },
    getRefreshSecret(),
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '30d' }
  );

const verifyAccessToken = (token) =>
  jwt.verify(token, getAccessSecret());

const verifyRefreshToken = (token) =>
  jwt.verify(token, getRefreshSecret());

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken
};
