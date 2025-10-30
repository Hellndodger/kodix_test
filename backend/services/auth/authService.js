const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const JWT_SECRET = process.env.JWT_SECRET || "replace-with-secure-secret";

// Simple in-memory user store. 
const users = [];
let nextId = 1;

/**
 * register
 *
 * Create a new user and return a signed JWT and a minimal user object.
 * Throws an error with status 400 when the username already exists.
 *
 * @param {string} username
 * @param {string} password
 * @returns {Promise<{token:string, user:object}>}
 */
async function register(username, password) {
  if (users.find((u) => u.username === username)) {
    const err = new Error("User already exists");
    err.status = 400;
    throw err;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: nextId++, username, passwordHash };
  users.push(user);

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, {
    expiresIn: "7d",
  });
  return { token, user: { id: user.id, username: user.username } };
}

async function login(username, password) {
  /**
   * login
   *
   * Validate credentials and return a JWT + user object. Throws 401 on invalid credentials.
   */
  const user = users.find((u) => u.username === username);
  if (!user) {
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, {
    expiresIn: "7d",
  });
  return { token, user: { id: user.id, username: user.username } };
}

function verifyToken(token) {
  /**
   * verifyToken
   *
   * Verify and decode a JWT using the server secret. Throws if invalid.
   */
  return jwt.verify(token, JWT_SECRET);
}

module.exports = { register, login, verifyToken, _users: users };
