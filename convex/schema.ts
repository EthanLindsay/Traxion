import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    role: v.union(
      v.literal("visitor"),
      v.literal("free_member"),
      v.literal("paid_member"),
      v.literal("worker"),
      v.literal("admin"),
      v.literal("boss"),
      v.literal("finance")
    ),
    createdAt: v.number(),
  }).index("by_email", ["email"]),
});