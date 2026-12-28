import { Hono } from "hono";
import { publishEnglishSentence, saveEnglishSentence } from "./useCase";

const app = new Hono<{ Bindings: Env }>();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

export default {
  fetch: app.fetch,
  async scheduled(
    controller: ScheduledController,
    env: Env,
    ctx: ExecutionContext,
  ) {
    if (controller.cron === "55 23 * * *") {
      ctx.waitUntil(saveEnglishSentence(env));
    } else if (controller.cron === "0 0 * * *") {
      ctx.waitUntil(publishEnglishSentence(env));
    }
  },
};
