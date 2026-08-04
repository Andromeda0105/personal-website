"use client";
import { BlogNavbar } from "../../components/blog/BlogNavbar";
import { BackgroundDecor } from "../../components/BackgroundDecor";
import { BlogCard } from "../../components/BlogCard";
import type { ArticleMetadata } from "@/types/article";
import articleData from "@/content/blog/article_list.json";
import { SubmitEvent, useState } from "react";

const ARTICLES_PER_PAGE = 5;



type TagProps = {
  des: string
};


export default function Home(){
  const articles = articleData as ArticleMetadata[];
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState("1");
  const [currentTag, setCurrentTag] = useState("");

  const allTags = new Map<string, number>();
  articles.forEach(art => {
    art.tags.forEach(tag => {
      allTags.set(tag, (allTags.get(tag) ?? 0) + 1);
    })
  })

  const selectedArticles = articles.filter((article) =>
    article.tags.includes(currentTag),
  );
  const totalPages = Math.max(
    1,
    Math.ceil(selectedArticles.length / ARTICLES_PER_PAGE),
  );

  function goToPage(page: number){
    const pagenum = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(pagenum);
    setPageInput(String(pagenum));
  };

  function movePage(delta: number) {
    goToPage(currentPage + delta);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const page = Number(pageInput);

    if (!Number.isInteger(page)) {
      setPageInput(String(currentPage));
      return;
    }

    goToPage(page);
  }

  function TagsButton({des}:TagProps){
    const selected = currentTag == des;

    return (
      <button
        type="button"
        className={`
          inline-flex
          h-8
          min-w-[70px]
          items-center
          justify-center
          rounded-full
          border-2
          border-of-stroke
          px-4
          font-body
          text-small
          text-of-text
          transition-colors
          ${selected ? "bg-accent-soft" : "bg-of-tag"}
          enabled:hover:bg-card
          enabled:hover:text-of-nav-hover
          disabled:cursor-not-allowed
        `}
        onClick={() => {
          setCurrentTag(des)
          setCurrentPage(1);
          setPageInput("1");
        }}
        disabled={selected}
        >
        {des}
      </button>
    );
  }

  const sortedArticles = [...selectedArticles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const showedArticles = sortedArticles.slice(
    (currentPage - 1) * ARTICLES_PER_PAGE,
    currentPage * ARTICLES_PER_PAGE,
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-pink-mist text-main">
      <BlogNavbar/>
      <BackgroundDecor detail={true}/>
      <section
        aria-label="Blog tags"
        className="
          relative
          z-10
          mx-auto
          mt-8
          w-[700px]
          max-w-[calc(100%-2rem)]
          rounded-lg
          border-2
          border-of-stroke
          bg-card/75
          px-5
          py-4
          shadow-[0_4px_0_rgba(214,88,159,0.18)]
        "
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          {[...allTags.entries()]
            .sort(([, valueA], [, valueB]) => valueB - valueA)
            .map(([name, ]) => (
              <TagsButton key={name} des={name} />
          ))}
        </div>
      </section>
      <section className="mx-auto mt-8 w-[700px] max-w-full">
        {showedArticles.map((article, index) => (
          <BlogCard
            key={`${article.slug}-${article.date}-${index}`}
            slug={article.slug}
            title={article.title}
            description={article.description}
            date={article.date}
            cover={article.cover}
          />
        ))}
      </section>

      <nav
        aria-label="Blog pagination"
        className="
          relative
          z-10
          mx-auto
          mt-12
          flex
          w-fit
          items-center
          gap-3
          rounded-lg
          border-2
          border-of-stroke
          bg-card/75
          px-4
          py-3
          shadow-[0_4px_0_rgba(214,88,159,0.18)]
        "
      >
        <button
          type="button"
          aria-label="Previous page"
          onClick={() => movePage(-1)}
          disabled={currentPage === 1}
          className="
            flex
            size-10
            items-center
            justify-center
            rounded-md
            border-2
            border-of-stroke
            bg-pink-mist
            font-nerd
            text-5xl
            text-of-text
            transition-colors
            enabled:hover:bg-accent-soft
            enabled:hover:text-of-nav-hover
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          
        </button>

        <form
          onSubmit={handleSubmit}
          className="
            flex
            h-10
            items-center
            rounded-md
            border-2
            border-of-stroke
            bg-pink-mist
            px-3
            font-code
            text-body
            text-of-text
          "
        >
          <input
            type="number"
            min={1}
            max={totalPages}
            value={pageInput}
            aria-label="Current page"
            onChange={(event) => {
              setPageInput(event.target.value);
            }}
            onBlur={() => {
              setPageInput(String(currentPage));
            }}
            className="
              w-10
              bg-transparent
              text-center
              outline-none
              [appearance:textfield]
              [&::-webkit-inner-spin-button]:appearance-none
              [&::-webkit-outer-spin-button]:appearance-none
            "
          />

          <span className="text-of-nav-text">/{totalPages}</span>
        </form>

        <button
          type="button"
          aria-label="Next page"
          onClick={() => movePage(1)}
          disabled={currentPage === totalPages}
          className="
            flex
            size-10
            items-center
            justify-center
            rounded-md
            border-2
            border-of-stroke
            bg-pink-mist
            font-nerd
            text-5xl
            text-of-text
            transition-colors
            enabled:hover:bg-accent-soft
            enabled:hover:text-of-nav-hover
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          
        </button>
      </nav>

    </main>
  )
}
