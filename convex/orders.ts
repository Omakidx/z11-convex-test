import { queryGeneric } from "convex/server";

/** The page depends on this. S2 and S3 break it with the next line, S5 by deleting the variable. */
export const list = queryGeneric({
  args: {},
  handler: async (ctx) => {
    // throw new Error("S2: broken on purpose");
    const shop = process.env.SHOP_NAME;
    if (!shop) throw new Error("SHOP_NAME is missing");
    return { shop, orders: (await ctx.db.query("orders").take(10)).length };
  },
});
