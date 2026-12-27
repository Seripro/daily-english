import type { News } from "./domain/news";
import { fetchGVNews, type GVItem } from "./gvDriver";
import { convert } from "html-to-text";

export const fetchGVNewsGateway = async (): Promise<News> => {
  const res = await fetchGVNews();
  const item: GVItem = res?.rss.channel.item[0];
  if (!item) throw new Error("item not found");
  const htmlContent = item["content:encoded"];
  const content = convert(htmlContent, {
    wordwrap: false,
    selectors: [
      { selector: "img", format: "skip" },
      { selector: "a", options: { ignoreHref: true } },
      { selector: "blockquote", format: "block" },
      { selector: ".originally-published", format: "skip" },
      { selector: ".wp-caption", format: "skip" },
      { selector: ".gv-rss-footer", format: "skip" },
    ],
  });
  return {
    title: item.title,
    link: item.link,
    creator: item["dc:creator"],
    content: content,
  };
};
