import type { RequestHandler } from "express";
import { connectMongo, safeObject } from "../db";
import { Forum, Thread, Post } from "../models";

export const listThreads: RequestHandler = async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ items: [] });
    await connectMongo();
    const forumSlug = String(req.query.forum || "");
    const forum = forumSlug ? await Forum.findOne({ slug: forumSlug }) : null;
    const filter: any = forum ? { forum: forum._id } : {};
    const items = await Thread.find(filter).sort({ updatedAt: -1 }).limit(50).lean();
    res.json({ items, forum });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
};

export const createThread: RequestHandler = async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.status(501).json({ error: "database not configured" });
    await connectMongo();
    const { forumSlug, title, content } = req.body || {};
    const forum = await Forum.findOne({ slug: forumSlug });
    if (!forum) return res.status(404).json({ error: "forum not found" });
    const thread = await Thread.create({ forum: forum._id, title });
    const post = await Post.create({ thread: thread._id, content });
    res.status(201).json({ item: safeObject(thread), firstPost: safeObject(post) });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
};

export const getThread: RequestHandler = async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.json({ item: null, posts: [] });
    await connectMongo();
    const id = req.params.id;
    const item = await Thread.findById(id).lean();
    if (!item) return res.status(404).json({ error: "not found" });
    const posts = await Post.find({ thread: id }).sort({ createdAt: 1 }).lean();
    res.json({ item, posts });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
};

export const addPost: RequestHandler = async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.status(501).json({ error: "database not configured" });
    await connectMongo();
    const id = req.params.id;
    const { content } = req.body || {};
    const post = await Post.create({ thread: id, content });
    await Thread.findByIdAndUpdate(id, { $set: { updatedAt: new Date() } });
    res.status(201).json({ item: safeObject(post) });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
};
