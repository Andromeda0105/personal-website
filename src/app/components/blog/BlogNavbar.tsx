import Link from "next/link";

const blogNavItems = [
  { label: "home", href: "/blog" },
  { label: "about", href: "/blog/about" },
  { label: "search", href: "/blog/search" },
  { label: "tags", href: "/blog/tags" },
  { label: "archives", href: "/blog/archives" },
];

export function BlogNavbar() {
  return (
    <>
      <header className="fixed left-1/2 top-6 z-50 w-full max-w-[860px] -translate-x-1/2 px-2">
        <nav
          aria-label="Blog navigation"
          className="
            grid
            grid-cols-5
            overflow-hidden
            rounded-lg
            border-2
            border-of-nav-text
            bg-card/70
            shadow-[0_4px_0_rgba(214,88,159,0.16)]
          "
        >
          {blogNavItems.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className={`
                flex
                min-h-12
                items-center
                justify-center
                px-3
                text-center
                font-cute
                text-small
                text-of-nav-text
                transition-colors
                hover:bg-accent-soft/45
                hover:text-of-nav-hover
                ${index === blogNavItems.length - 1 ? "" : "border-r-2 border-of-nav-text"}
              `}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <div aria-hidden="true" className="mb-14 h-20" />
    </>
  );
}
