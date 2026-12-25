import { httpActionGeneric, httpRouter, makeFunctionReference } from "convex/server";

const list = makeFunctionReference<"query", Record<string, never>, { shop: string; orders: number }>("orders:list");
const http = httpRouter();

/** The page to watch: https://<deployment name>.convex.site/shop. It answers 500 when orders:list fails. */
http.route({
  path: "/shop",
  method: "GET",
  handler: httpActionGeneric(async (ctx) => {
    const { shop, orders } = await ctx.runQuery(list, {});
    return new Response(`<h1>${shop}</h1><p>${orders} orders</p>`, {
      headers: { "content-type": "text/html" },
    });
  }),
});

export default http;
