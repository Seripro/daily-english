export const translate = async (
  sentence: string,
  env: Env,
): Promise<string> => {
  const response = await env.AI.run("@cf/google/gemma-4-26b-a4b-it", {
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
  if (!content) {
    throw new Error("Translation returned empty content");
  }
  return content;
};
