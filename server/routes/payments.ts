import type { RequestHandler } from "express";

export const createRazorpayOrder: RequestHandler = async (req, res) => {
  res.status(501).json({
    error: "Razorpay is not configured",
    detail:
      "Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment, then implement order creation.",
  });
};

export const createStripeCheckout: RequestHandler = async (req, res) => {
  res.status(501).json({
    error: "Stripe is not configured",
    detail:
      "Set STRIPE_SECRET_KEY in environment, then implement checkout session creation.",
  });
};

export const createPaypalOrder: RequestHandler = async (req, res) => {
  res.status(501).json({
    error: "PayPal is not configured",
    detail:
      "Set PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET in environment, then implement order creation.",
  });
};
