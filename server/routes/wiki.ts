import type { RequestHandler } from "express";
import { Article } from "../models";
import { connectMongo, safeObject } from "../db";

export const searchArticles: RequestHandler = async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ items: [], note: "MONGODB_URI missing; returning empty list" });
    await connectMongo();
    const q = String(req.query.search || "").trim();
    const filter = q
      ? { $or: [{ title: { $regex: q, $options: "i" } }, { tags: { $in: [q] } }] }
      : {};
    const items = await Article.find(filter).sort({ updatedAt: -1 }).limit(30).lean();
    res.json({ items });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
};

export const createArticle: RequestHandler = async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.status(501).json({ error: "database not configured" });
    await connectMongo();
    const { title, content, tags } = req.body || {};
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    const article = await Article.create({ title, slug, content, tags });
    res.status(201).json({ item: safeObject(article) });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
};
