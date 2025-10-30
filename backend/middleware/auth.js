const authService = require("../services/auth/authService");

/**
 * jwtGuard
 *
 * Express middleware that validates the Authorization header Bearer token and
 * attaches the decoded payload to `req.user`. Responds with 401 on missing/invalid token.
 */
function jwtGuard(req, res, next) {
  const authHeader = req.headers["authorization"] || "";
  const match = authHeader.match(/^Bearer\s+(.*)$/i);
  if (!match) return res.status(401).json({ error: "Missing token" });

  const token = match[1];
  try {
    const payload = authService.verifyToken(token);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = { jwtGuard };
