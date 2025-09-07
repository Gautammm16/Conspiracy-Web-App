import type { RequestHandler } from "express";
import { connectMongo, safeObject } from "../db";
import { Request as ReqModel } from "../models";

export const creatorRequest: RequestHandler = async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.status(501).json({ error: "database not configured" });
    await connectMongo();
    const { name, email, message, channel } = req.body || {};
    const item = await ReqModel.create({ type: "creator", name, email, message, details: { channel } });
    res.status(201).json({ item: safeObject(item) });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
};

export const privateForumRequest: RequestHandler = async (req, res) => {
  try {
    if (!process.env.MONGODB_URI) return res.status(501).json({ error: "database not configured" });
    await connectMongo();
    const { name, email, members, purpose } = req.body || {};
    const item = await ReqModel.create({ type: "private_forum", name, email, details: { members, purpose } });
    res.status(201).json({ item: safeObject(item) });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
};
