/**
 * Main Express server entrypoint
 *
 * Sets up middleware and mounts the API routers for posts, comments, and auth.
 * Keep this file minimal — business logic lives in services and route modules.
 */
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;

// Basic middleware
app.use(cors());
app.use(express.json());

// Routes (kept in separate modules)
const postsRouter = require("./routes/posts");
const commentsRouter = require("./routes/comments");
const authRouter = require("./routes/auth");

app.use("/api/posts", postsRouter);
app.use("/api/comments", commentsRouter);
app.use("/api/auth", authRouter);

// Health
app.get("/api/health", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`🔥 Server running on http://localhost:${PORT}`);
});