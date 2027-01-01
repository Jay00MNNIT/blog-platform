import { Router } from "express";
import mongoose from "mongoose";
import Post from "../models/Post.js";
import Comment from "../models/Comment.js";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
const FIELDS = ["title", "category", "content", "coverImage", "tags", "status"];
const PER_PAGE = 10;

const pickFields = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const makeSlug = (title) => {
  const base = String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${base || "post"}-${Date.now().toString(36)}`;
};

// Loads the post and checks that the user is its author or an admin
async function loadOwnPost(req, res, next) {
  const post = mongoose.isValidObjectId(req.params.id) && 
    (await Post.findById(req.params.id));
  if (!post) 
    return res.status(404).json({ message: "Post not found" });
  const user = await User.findById(req.userId);
  if (!post.author.equals(req.userId) && user?.role !== "admin") {
    return res.status(403).json({ message: "You cannot change this post" });
  }
  req.post = post;
  next();
}

router.get("/", async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const filter = { status: "published" };
  if (req.query.category) 
    filter.category = String(req.query.category);
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  if (q) {
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ title: regex }, { tags: regex }];
  }
  
  const [posts, total] = await Promise.all([
    Post.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * PER_PAGE)
      .limit(PER_PAGE)
      .populate("author", "name"),
    Post.countDocuments(filter),
  ]);
  res.json({ posts, page, totalPages: Math.ceil(total / PER_PAGE), total });
});

router.get("/mine", requireAuth, async (req, res) => {
  const posts = await Post.find({ author: req.userId }).sort({ createdAt: -1 });
  res.json({ posts });
});

router.get("/:slug", async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug, status: "published" }).populate("author", "name");
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json({ post });
});

router.post("/", requireAuth, async (req, res) => {
  const data = pickFields(req.body);
  const post = await Post.create({ ...data, slug: makeSlug(data.title), author: req.userId });
  res.status(201).json({ post });
});

router.put("/:id", requireAuth, loadOwnPost, async (req, res) => {
  req.post.set(pickFields(req.body));
  await req.post.save();
  res.json({ post: req.post });
});

router.delete("/:id", requireAuth, loadOwnPost, async (req, res) => {
  await Comment.deleteMany({ post: req.post._id });
  await req.post.deleteOne();
  res.json({ message: "Post deleted" });
});

export default router;
