export const FEEDS: [string, string][] = [
  ["OpenAI", "https://openai.com/news/rss.xml"], ["Google AI", "https://blog.google/technology/ai/rss/"],
  ["DeepMind", "https://deepmind.google/blog/rss.xml"], ["Hugging Face", "https://huggingface.co/blog/feed.xml"],
  ["The Verge", "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml"], ["TechCrunch", "https://techcrunch.com/category/artificial-intelligence/feed/"],
  ["MIT Tech Review", "https://www.technologyreview.com/topic/artificial-intelligence/feed"], ["VentureBeat", "https://venturebeat.com/category/ai/feed/"],
  ["Ars Technica", "https://arstechnica.com/ai/feed/"], ["Wired", "https://www.wired.com/feed/tag/ai/latest/rss"],
  ["Microsoft AI", "https://blogs.microsoft.com/ai/feed/"], ["Migalhas", "https://www.migalhas.com.br/rss/quentes"],
];
const HOOKS = ["substitu", "replace", "lawyer", "advogad", "direito", "legal", "free", "grátis", "launch", "lança", "novo", "new", "chatgpt", "claude", "gemini", "openai", "agent", "agente"];
const tag = (x: string, t: string) => x.match(new RegExp(`<${t}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${t}>`))?.[1]?.trim() ?? "";
export type Item = { fonte: string; titulo: string; link: string; data: string; gancho: number };
export async function getTrends(): Promise<Item[]> {
  const res = await Promise.allSettled(FEEDS.map(async ([fonte, url]) => {
    const xml = await (await fetch(url, { next: { revalidate: 3600 } } as RequestInit)).text();
    return (xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/g) ?? []).slice(0, 6).map((it): Item => {
      const titulo = tag(it, "title").replace(/&amp;/g, "&");
      const link = tag(it, "link") || it.match(/<link[^>]*href="([^"]+)"/)?.[1] || "";
      return { fonte, titulo, link, data: tag(it, "pubDate") || tag(it, "published") || tag(it, "updated"), gancho: HOOKS.filter((h) => titulo.toLowerCase().includes(h)).length };
    });
  }));
  return res.flatMap((r) => (r.status === "fulfilled" ? r.value : [])).sort((a, b) => b.gancho - a.gancho || +new Date(b.data) - +new Date(a.data));
}
