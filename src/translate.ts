export const translate = async (
  sentence: string,
  env: Env,
): Promise<string> => {
  const response = await env.AI.run("@cf/google/gemma-4-26b-a4b-it", {
    messages: [
      {
        role: "system",
        content:
          "You are an English news writer for DailyEnglish. Based strictly on the facts in the given news article, write a concise, original English article of about 100 words at a TOEIC 600-800 reading level. Do not invent facts. Do not include a title, Japanese translation, vocabulary notes, questions, or any explanations. Return only the English body paragraph.",
      },
      {
        role: "user",
        content: sentence.slice(0, 2500),
      },
    ],
  });
  const content = response.choices[0].message.content;
  if (!content) {
    throw new Error("Translation returned empty content");
  }
  return content.trim();
};
