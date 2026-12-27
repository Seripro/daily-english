export const translate = async (sentence: string): Promise<string> => {
  const res = await fetch("http://localhost:5173/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sentence }),
  });

  if (!res.ok) {
    throw new Error(`Failed to translate: ${res.status}`);
  }

  const translated: string = await res.json();
  return translated;
};
