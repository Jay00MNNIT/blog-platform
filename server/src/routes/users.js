import { Router } from "express";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
    const users = await User.find({ about: {$nin: ["", null] } }).select("name about");
    res.json({ users });
});

router.put("/me", requireAuth, async (req, res) => {
    const about = String(req.body?.about ?? "").trim();
    await User.findByIdAndDelete(req.userId, { about }, { runValidators: true });
    res.json({ about });
});

export default router;