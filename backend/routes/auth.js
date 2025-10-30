const express = require("express");
const router = express.Router();
const authService = require("../services/auth/authService");

/**
 * Auth routes
 *
 * Provides registration and login endpoints. Uses the in-memory authService.
 */

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: "username and password required" });

    const result = await authService.register(username, password);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(err.status || 500).json({ error: err.message || "Register failed" });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: "username and password required" });

    const result = await authService.login(username, password);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(err.status || 500).json({ error: err.message || "Login failed" });
  }
});

module.exports = router;
