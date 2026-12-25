import { cronJobs, makeFunctionReference } from "convex/server";

const crons = cronJobs();
crons.interval("fill the shop", { minutes: 1 }, makeFunctionReference<"mutation">("stock:fill") as never, {});

export default crons;
