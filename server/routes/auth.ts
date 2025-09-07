import type { RequestHandler } from "express";

export const startSSO: RequestHandler = async (_req, res) => {
  res.status(501).json({
    error: "SSO not implemented",
    detail: "Configure your identity provider and implement SSO flow.",
  });
};

export const ssoCallback: RequestHandler = async (_req, res) => {
  res.status(501).json({
    error: "SSO callback not implemented",
    detail: "Handle provider callback to complete login and set session.",
  });
};
