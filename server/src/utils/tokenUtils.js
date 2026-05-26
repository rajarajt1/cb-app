const jwt = require('jsonwebtoken');

function signToken(payload, secret = process.env.JWT_SECRET, options = {}) {
  return jwt.sign(payload, secret, options);
}

function verifyToken(token, secret = process.env.JWT_SECRET) {
  return jwt.verify(token, secret);
}

module.exports = { signToken, verifyToken };
