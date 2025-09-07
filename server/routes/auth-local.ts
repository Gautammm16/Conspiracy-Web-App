import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cookie from "cookie";
import { connectMongo } from "../db";
import { User } from "../models";

const TOKEN_NAME = "token";
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change";
const COOKIE_OPTS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: false,
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
};

export const register: RequestHandler = async (req, res) => {
  await connectMongo();
  const { username, email, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: "username and password required" });
  const hash = await bcrypt.hash(password, 10);
  const count = await User.countDocuments();
  const roles = count === 0 ? ["admin"] : ["user"];
  const user = await User.create({ username, email, roles, badges: [], points: 0, passwordHash: hash });
  const token = jwt.sign({ sub: user._id, roles: user.roles }, JWT_SECRET, { expiresIn: "7d" });
  res.setHeader("Set-Cookie", cookie.serialize(TOKEN_NAME, token, COOKIE_OPTS));
  res.json({ user: sanitize(user) });
};

export const login: RequestHandler = async (req, res) => {
  await connectMongo();
  const { username, password } = req.body || {};
  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ error: "invalid credentials" });
  const ok = await bcrypt.compare(password, (user as any).passwordHash || "");
  if (!ok) return res.status(401).json({ error: "invalid credentials" });
  const token = jwt.sign({ sub: user._id, roles: user.roles }, JWT_SECRET, { expiresIn: "7d" });
  res.setHeader("Set-Cookie", cookie.serialize(TOKEN_NAME, token, COOKIE_OPTS));
  res.json({ user: sanitize(user) });
};

export const me: RequestHandler = async (req, res) => {
  const user = await getUserFromReq(req);
  if (!user) return res.status(401).json({ error: "unauthenticated" });
  res.json({ user: sanitize(user) });
};

export const logout: RequestHandler = async (_req, res) => {
  res.setHeader("Set-Cookie", cookie.serialize(TOKEN_NAME, "", { ...COOKIE_OPTS, maxAge: 0 }));
  res.json({ ok: true });
};

export async function getUserFromReq(req: any) {
  try {
    const cookies = cookie.parse(req.headers.cookie || "");
    const token = cookies[TOKEN_NAME];
    if (!token) return null;
    const payload: any = jwt.verify(token, JWT_SECRET);
    await connectMongo();
    const user = await User.findById(payload.sub);
    return user;
  } catch {
    return null;
  }
}

export function requireAuth(roles?: string[]): RequestHandler {
  return async (req, res, next) => {
    const user = await getUserFromReq(req);
    if (!user) return res.status(401).json({ error: "unauthenticated" });
    if (roles && roles.length && !user.roles.some((r: string) => roles.includes(r))) {
      return res.status(403).json({ error: "forbidden" });
    }
    (req as any).user = user;
    next();
  };
}

function sanitize(user: any) {
  const u = user.toObject ? user.toObject() : user;
  delete u.passwordHash;
  return u;
}
