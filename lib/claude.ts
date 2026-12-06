// Opcional: sem ANTHROPIC_API_KEY, retorna null e a UI mostra "configure a chave".
export async function ask(prompt: string): Promise<string | null> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-5", max_tokens: 600, messages: [{ role: "user", content: prompt }] }),
  });
  const d = await r.json();
  return d.content?.[0]?.text ?? null;
}
