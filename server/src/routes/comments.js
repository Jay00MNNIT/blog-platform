import { Router } from "express";
import mongoose from "mongoose";
import Comment from "../models/Comment.js";
import Post from "../models/Post.js";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/post/:postId", async (req, res) => {
  const { postId } = req.params;
  const post = mongoose.isValidObjectId(postId) && (await Post.exists({ _id: postId, status: "published" }));
  if (!post) return res.status(404).json({ message: "Post not found" });
  const comments = await Comment.find({ post: postId }).sort({ createdAt: 1 }).populate("author", "name");
  res.json({ comments });
});

router.post("/post/:postId", requireAuth, async (req, res) => {
  const { postId } = req.params;
  const post = mongoose.isValidObjectId(postId) && (await Post.exists({ _id: postId, status: "published" }));
  if (!post) return res.status(404).json({ message: "Post not found" });
  const comment = await Comment.create({ text: req.body?.text, post: postId, author: req.userId });
  await comment.populate("author", "name");
  res.status(201).json({ comment });
});

// Allowed: comment author, post author or admin
router.delete("/:id", requireAuth, async (req, res) => {
  const comment = mongoose.isValidObjectId(req.params.id) && (await Comment.findById(req.params.id));
  if (!comment) return res.status(404).json({ message: "Comment not found" });
  const [post, user] = await Promise.all([Post.findById(comment.post), User.findById(req.userId)]);
  const allowed = comment.author.equals(req.userId) || post?.author.equals(req.userId) || user?.role === "admin";
  if (!allowed) return res.status(403).json({ message: "You cannot delete this comment" });
  await comment.deleteOne();
  res.json({ message: "Comment deleted" });
});

export default router;
