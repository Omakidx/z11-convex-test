/** The shop's address. The page itself comes from Convex, so it fails when Convex or its function fails. */
const CONVEX = "https://clean-ostrich-980.convex.site";

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405 });
    const { pathname } = new URL(request.url);
    if (pathname !== "/" && pathname !== "/shop") return new Response("Not found", { status: 404 });
    const page = await fetch(`${CONVEX}/shop`, { method: request.method, redirect: "manual" });
    return new Response(page.body, {
      status: page.status,
      headers: { "content-type": page.headers.get("content-type") ?? "text/plain", "cache-control": "no-store" },
    });
  },
};
