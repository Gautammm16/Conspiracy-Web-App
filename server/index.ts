import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { createRazorpayOrder, createStripeCheckout, createPaypalOrder } from "./routes/payments";
import { startSSO, ssoCallback } from "./routes/auth";
import { searchArticles, createArticle } from "./routes/wiki";
import { listForums, createForum } from "./routes/forum";
import { listThreads, createThread, getThread, addPost } from "./routes/threads";
import * as Admin from "./routes/admin";
import { connectMongo } from "./db";
import cookieParser from "cookie-parser";
import { register, login, me, logout, requireAuth } from "./routes/auth-local";
import { externalSearch, pageById, pageRich } from "./routes/mediawiki";
import { creatorRequest, privateForumRequest } from "./routes/requests";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  // DB connect (lazy errors surface on first request)
  void connectMongo().catch(() => {});

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Wiki
  app.get("/api/articles", searchArticles); // ?search=
  app.post("/api/articles", requireAuth(["user","admin","moderator"]), createArticle);
  app.get("/api/wiki/external", externalSearch);
  app.get("/api/wiki/page", pageById);
  app.get("/api/wiki/page-rich", pageRich);

  // Forum
  app.get("/api/forums", listForums);
  app.post("/api/forums", requireAuth(["admin","moderator","creator"]), createForum);
  app.get("/api/threads", listThreads); // ?forum=slug
  app.post("/api/threads", requireAuth(["user","admin","creator","moderator"]), createThread);
  app.get("/api/threads/:id", getThread);
  app.post("/api/threads/:id/posts", requireAuth(["user","admin","creator","moderator"]), addPost);

  // Payments
  app.post("/api/payments/razorpay/order", createRazorpayOrder);
  app.post("/api/payments/stripe/checkout", createStripeCheckout);
  app.post("/api/payments/paypal/order", createPaypalOrder);

  // Auth (local JWT)
  app.post("/api/auth/register", register);
  app.post("/api/auth/login", login);
  app.get("/api/auth/me", me);
  app.post("/api/auth/logout", logout);

  // Requests
  app.post("/api/requests/creator", requireAuth(["user","admin","creator","moderator"]), creatorRequest);
  app.post("/api/requests/private-forum", requireAuth(["user","admin","creator","moderator"]), privateForumRequest);

  // Admin APIs
  app.get("/api/admin/users", requireAuth(["admin"]), Admin.listUsers);
  app.patch("/api/admin/users/:id/roles", requireAuth(["admin"]), Admin.updateUserRoles);

  // Auth SSO (stubs)
  app.post("/api/auth/sso/start", startSSO);
  app.get("/api/auth/sso/callback", ssoCallback);

  return app;
}
