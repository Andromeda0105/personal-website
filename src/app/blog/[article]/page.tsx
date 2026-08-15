import { BlogNavbar } from "@/app/components/blog/BlogNavbar";
import { Markdown } from "@/app/components/blog/Markdown";
import { getArticle, getArticleSlugs } from "@/lib/blog";
import { BackgroundDecor } from "@/app/components/BackgroundDecor";
import { TableOfContents } from "@/app/components/blog/TableOfContents";
import { extractTableOfContents } from "@/lib/toc";

type Props = {
  params: Promise<{
    article: string;
  }>;
};

export async function generateStaticParams() {
  const articles = await getArticleSlugs();

  return articles.map((article) => ({
    article,
  }));
}

export default async function ArticlePage({ params }: Props) {
  const { article } = await params;

  const markdown = await getArticle(article);
  const tocItems = extractTableOfContents(markdown);

  return (
    <main className="mx-auto max-w-[1180px] px-6 py-8">
      <BlogNavbar />
      <BackgroundDecor detail={false} />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,900px)_220px]">
        <article>
          <Markdown>{markdown}</Markdown>
        </article>

        <TableOfContents items={tocItems} />
      </div>
    </main>
  );
}
