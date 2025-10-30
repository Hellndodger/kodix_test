const express = require("express");
const router = express.Router();
const placeholder = require("../services/placeholder/placeholderService");

/**
 * Comments routes
 *
 * GET /api/comments?postId=...  - returns comments (optionally filtered by postId)
 */

// GET /api/comments?postId=1
router.get("/", async (req, res) => {
  try {
    const postId = req.query.postId;
    const comments = await placeholder.getComments(postId);
    // sort by id for convenience
    comments.sort((a, b) => a.id - b.id);
    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch comments" });
  }
});

module.exports = router;
