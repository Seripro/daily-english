import { fetchGVNewsGateway } from "./gvGateway";
import { translate } from "./translate";
import { drizzle } from "drizzle-orm/d1";
import { messagesTable } from "./db/schema";
import { sendMessage } from "./line";
import { eq } from "drizzle-orm";

export const fetchNews = async () => {
  try {
    const news = await fetchGVNewsGateway();
    return news;
  } catch (e) {
    console.error("Failed to deliver daily news:", e);
  }
};

export const saveEnglishSentence = async (env: Env) => {
  const todayJST = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Tokyo",
  }).format(new Date());
  try {
    const news = await fetchNews();
    if (news) {
      const translated = await translate(news.content, env);
      const db = drizzle(env.DB);
      const newMessage = {
        date: todayJST,
        title: news.title,
        content: translated,
        source_url: news.link,
      };
      await db.insert(messagesTable).values(newMessage);
    } else {
      throw new Error("News not found");
    }
  } catch (e) {
    console.error("Failed to save English sentence:", e);
    throw new Error("Failed to save English sentence");
  }
};

export const publishEnglishSentence = async (env: Env) => {
  const todayJST = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Tokyo",
  }).format(new Date());
  const db = drizzle(env.DB);
  const news = await db
    .select()
    .from(messagesTable)
    .where(eq(messagesTable.date, todayJST));
  const row = news[0];
  if (!row) {
    throw new Error(`Message not found for date: ${todayJST}`);
  }
  const issueNumber = String(row.id).padStart(3, "0");
  const message = [
    `📰 DailyEnglish #${issueNumber}`,
    "",
    row.title,
    "",
    row.content,
    "",
    "Source: Global Voices",
    row.source_url,
  ].join("\n");
  await sendMessage(message, env.LINE_CHANNEL_ACCESS_TOKEN);
};
