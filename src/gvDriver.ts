import { XMLParser } from "fast-xml-parser";

export type GVItem = {
  title: string;
  link: string;
  "dc:creator": string;
  "content:encoded": string;
};

type GVResponse = {
  rss: {
    channel: {
      item: GVItem[];
    };
  };
};

export const fetchGVNews = async (): Promise<GVResponse> => {
  const res = await fetch("https://globalvoices.org/feed/");
  if (!res.ok) {
    throw new Error(`Failed to fetch Global Voices RSS: ${res.status}`);
  }

  const xml = await res.text();
  const parser = new XMLParser();
  const content: GVResponse = parser.parse(xml);
  return content;
};
