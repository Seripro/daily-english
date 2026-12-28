import { Hono } from "hono";
import { translate } from "./translate";
import {
  fetchNews,
  publishEnglishSentence,
  saveEnglishSentence,
} from "./useCase";

const app = new Hono<{ Bindings: Env }>();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.get("/api/news", async (c) => {
  const content = await fetchNews();
  return c.json(content);
});

app.post("/api/translate", async (c) => {
  const { sentence } = await c.req.json<{ sentence: string }>();
  try {
    const content = await translate(sentence, c.env);
    return c.json(content);
  } catch (e) {
    console.error(e);
    return c.json({ error: "Translation failed" }, 500);
  }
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
