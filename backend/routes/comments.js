const express = require("express");
const router = express.Router();
const Comment = require("../models/Comment");

// get all comments
router.get("/", async (req, res) => {
  try {
    const comments = await Comment.find().sort({ createdAt: 1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// add comment or reply
router.post("/", async (req, res) => {
  const { username, text, parentId } = req.body;

  if (!username || !text) {
    return res.status(400).json({ message: "username and text are required" });
  }

  try {
    const comment = new Comment({
      username,
      text,
      parentId: parentId || null,
    });
    const saved = await comment.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
