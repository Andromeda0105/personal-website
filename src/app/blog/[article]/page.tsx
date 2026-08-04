import { BlogNavbar } from "@/app/components/blog/BlogNavbar";
import { Markdown } from "@/app/components/blog/Markdown";
import { getArticle } from "@/lib/blog";
import { BackgroundDecor } from "@/app/components/BackgroundDecor";

type Props = {
  params: Promise<{
    article: string;
  }>;
};

export default async function ArticlePage({ params }: Props) {
  const { article } = await params;
  const markdown = await getArticle(article);

  return (
    <main className="mx-auto max-w-[900px] px-6 py-8">
      <BlogNavbar />
      <BackgroundDecor detail={false}/>
      <article>
        <Markdown>{markdown}</Markdown>
      </article>
    </main>
  );
}
