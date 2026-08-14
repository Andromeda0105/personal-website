import type { TocItem } from "@/lib/toc";

type TableOfContentsProps = {
  items: TocItem[];
};

export function TableOfContents({ items }: TableOfContentsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <aside
      aria-label="Table of contents"
      className="
        sticky
        top-28
        hidden
        max-h-[calc(100vh-8rem)]
        overflow-y-auto
        rounded-lg
        border-2
        border-of-stroke
        bg-card/75
        px-4
        py-4
        text-of-text
        shadow-[0_4px_0_rgba(214,88,159,0.18)]
        lg:block
      "
    >
      <p className="mb-3 font-cute text-body-big text-of-text">contents</p>
      <nav className="flex flex-col gap-2">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`
              rounded-md
              px-2
              py-1
              font-body
              text-small
              text-of-nav-text
              transition-colors
              hover:bg-pink-mist
              hover:text-of-nav-hover
              ${item.level === 3 ? "ml-4" : ""}
            `}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}
