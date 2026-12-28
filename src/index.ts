import { Hono } from "hono";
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
    const response = await c.env.AI.run("@cf/google/gemma-4-26b-a4b-it", {
      messages: [
        {
          role: "system",
          content:
            "You are a Japanese-English translator. Please translate Japanese sentence to English. Return only the result without explanations.",
        },
        {
          role: "user",
          content: sentence,
        },
      ],
    });
    const content = response.choices[0].message.content;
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
