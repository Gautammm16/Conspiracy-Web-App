import type { RequestHandler } from "express";
import { Forum } from "../models";
import { connectMongo, safeObject } from "../db";

export const listForums: RequestHandler = async (_req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ items: [], note: "MONGODB_URI missing; returning empty list" });
    await connectMongo();
    const items = await Forum.find().sort({ createdAt: -1 }).limit(50).lean();
    res.json({ items });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
};

export const createForum: RequestHandler = async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.status(501).json({ error: "database not configured" });
    await connectMongo();
    const { name, visibility } = req.body || {};
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    const forum = await Forum.create({ name, slug, visibility });
    res.status(201).json({ item: safeObject(forum) });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
};
