import fs from "node:fs/promises";
import path from "node:path";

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
