import fs from "node:fs/promises";
import path from "node:path";
import articleData from "@/content/blog/article_list.json";

export async function getArticle(article: string) {
  const filePath = path.join(
    process.cwd(),
    "src",
    "content",
    "blog",
    `${article}.md`
  );

  return await fs.readFile(filePath, "utf8");
}

export function getArticleSlugs(): string[] {
  return articleData.map((article) => article.slug);
}
