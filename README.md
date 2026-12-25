# Convex test shop

A made-up shop that Z11 watches in its tests. It holds no real data.

- `convex/orders.ts` reads the orders. `/shop` shows them, and answers 500 when that function fails.
- A push to `main` deploys to Convex. The deploy carries the commit in its message.
- The deploy key is the repository secret `CONVEX_DEPLOY_KEY`. It is never in the code, a log or a chat.
- `SHOP_NAME` is a variable in the Convex deployment. Without it the page fails.

- `site/` is a small Cloudflare Worker at `convex-test.z11.dev`. It passes requests on to the page at Convex.
