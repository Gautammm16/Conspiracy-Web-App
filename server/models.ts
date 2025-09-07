import mongoose, { Schema } from "mongoose";

const RequestSchema = new Schema(
  {
    type: { type: String, enum: ["creator", "private_forum"], required: true },
    name: { type: String },
    email: { type: String },
    message: { type: String },
    details: { type: Object },
  },
  { timestamps: true }
);

const UserSchema = new Schema(
  {
    username: { type: String, required: true, unique: true, index: true },
    email: { type: String },
    passwordHash: { type: String },
    badges: [{ type: String }],
    points: { type: Number, default: 0 },
    roles: [{ type: String }],
  },
  { timestamps: true }
);

const ArticleSchema = new Schema(
  {
    title: { type: String, required: true, index: "text" },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    tags: [{ type: String, index: true }],
    author: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const ForumSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    visibility: { type: String, enum: ["public", "private"], default: "public" },
    owner: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const ThreadSchema = new Schema(
  {
    forum: { type: Schema.Types.ObjectId, ref: "Forum", index: true },
    title: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const PostSchema = new Schema(
  {
    thread: { type: Schema.Types.ObjectId, ref: "Thread", index: true },
    author: { type: Schema.Types.ObjectId, ref: "User" },
    content: { type: String, required: true },
  },
  { timestamps: true }
);

export const User = mongoose.models.User || mongoose.model("User", UserSchema);
export const Article = mongoose.models.Article || mongoose.model("Article", ArticleSchema);
export const Forum = mongoose.models.Forum || mongoose.model("Forum", ForumSchema);
export const Thread = mongoose.models.Thread || mongoose.model("Thread", ThreadSchema);
export const Post = mongoose.models.Post || mongoose.model("Post", PostSchema);
export const Request = mongoose.models.Request || mongoose.model("Request", RequestSchema);
