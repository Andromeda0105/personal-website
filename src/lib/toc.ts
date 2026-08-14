export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

function normalizeHeadingText(text: string) {
  return text
    .replace(/[`*_~[\]()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function slugifyHeading(text: string) {
  const slug = normalizeHeadingText(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return slug || "section";
}

export function createUniqueHeadingId(
  text: string,
  counts: Map<string, number>,
) {
  const slug = slugifyHeading(text);
  const count = counts.get(slug) ?? 0;

  counts.set(slug, count + 1);

  return count === 0 ? slug : `${slug}-${count + 1}`;
}

export function extractTableOfContents(markdown: string): TocItem[] {
  const counts = new Map<string, number>();
  const headings = markdown.matchAll(/^(#{2,3})\s+(.+)$/gm);

  return [...headings].map((heading) => {
    const text = normalizeHeadingText(heading[2]);

    return {
      id: createUniqueHeadingId(text, counts),
      text,
      level: heading[1].length as 2 | 3,
    };
  });
}
