const express = require("express");
const router = express.Router();
const placeholder = require("../services/placeholder/placeholderService");
const { jwtGuard } = require("../middleware/auth");

/**
 * Posts routes
 *
 * - GET /api/posts?limit=n  -> returns a list of posts (public)
 * - GET /api/posts/:id      -> protected endpoint that returns post details and comments
 */

// GET /api/posts?limit=6  -> returns array of posts sorted by id
router.get("/", async (req, res) => {
  try {
    const limit = req.query.limit ? Number(req.query.limit) : undefined;
    const posts = await placeholder.getSortedPosts(limit);
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

// GET /api/posts/:id -> protected, returns post details and its comments
router.get("/:id", jwtGuard, async (req, res) => {
  try {
    const id = req.params.id;
    const post = await placeholder.getPostById(id);
    if (!post || !post.id) return res.status(404).json({ error: "Not found" });
    const comments = await placeholder.getComments(id);
    res.json({ ...post, comments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch post details" });
  }
});

module.exports = router;
