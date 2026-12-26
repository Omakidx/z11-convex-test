import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  orders: defineTable({ item: v.string(), quantity: v.number(), note: v.optional(v.string()) }),
});
