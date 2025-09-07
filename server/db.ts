import mongoose from "mongoose";

export async function connectMongo(uri?: string) {
  const mongoUri = uri || process.env.MONGODB_URI || "";
  if (!mongoUri) throw new Error("MONGODB_URI not set");
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  await mongoose.connect(mongoUri, { dbName: process.env.MONGODB_DB || undefined });
  return mongoose.connection;
}

export function safeObject<T>(doc: any): T {
  return JSON.parse(JSON.stringify(doc));
}
