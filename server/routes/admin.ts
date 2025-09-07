import type { RequestHandler } from "express";
import { connectMongo } from "../db";
import { User } from "../models";

export const listUsers: RequestHandler = async (_req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ items: [] });
    await connectMongo();
    const items = await User.find().sort({ createdAt: -1 }).lean();
    res.json({ items });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
};

export const updateUserRoles: RequestHandler = async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.status(501).json({ error: "database not configured" });
    await connectMongo();
    const id = req.params.id;
    const roles = Array.isArray(req.body.roles) ? req.body.roles : [];
    const item = await User.findByIdAndUpdate(id, { roles }, { new: true });
    res.json({ item });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
};
