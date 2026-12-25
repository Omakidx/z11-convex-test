import { internalMutationGeneric } from "convex/server";

/** S8: rows in the new shape, so that Convex refuses the older schema. It stops at three. */
export const fill = internalMutationGeneric({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db.query("orders").take(3);
    if (rows.length < 3) await ctx.db.insert("orders", { item: "Mug", quantity: 1 });
  },
});
