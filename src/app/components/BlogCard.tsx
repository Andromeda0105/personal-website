import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/path";

type BlogCardProps = {
  slug: string;
  title: string;
  description: string;
  date: string;
  cover: string;
};

function EnvelopeFrame() {
  return (
    <svg
      viewBox="0 0 320 220"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="318"
        height="218"
        fill="var(--color-card)"
        stroke="currentColor"
        strokeWidth="2"
      />

      <path
        d="M 1 1 H 319 L 286 36 H 34 Z"
        fill="var(--color-card)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <line
        x1="1"
        y1="178"
        x2="319"
        y2="178"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function DescriptionFrame() {
  return (
    <svg
      viewBox="0 0 320 220"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="318"
        height="218"
        fill="var(--color-card)"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export function BlogCard({
  slug,
  title,
  description,
  date,
  cover,
}: BlogCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="
        group
        grid
        w-full
        max-w-[680px]
        grid-cols-1
        gap-6
        text-of-stroke
        transition-transform
        duration-200
        hover:-translate-y-1
        hover:text-of-nav-hover
        md:grid-cols-2
        my-10
      "
    >
      {/* 左側信封 */}
      <article className="relative aspect-[320/220]">
        <div className="pointer-events-none absolute inset-0">
          <EnvelopeFrame />
        </div>

        {/* Cover picture */}
        <div
          className="absolute inset-x-[2px] z-0 overflow-hidden w-[270px] mx-auto"
          style={{
            top: "16.8%",
            bottom: "19.5%",
          }}
        >
          <Image
            src={withBasePath(cover)}
            alt=""
            fill
            sizes="320px"
            className="
              object-cover
              transition-transform
              duration-300
              group-hover:scale-105
            "
          />
        </div>

        {/* Title */}
        <div
          className="
            absolute
            inset-x-[12%]
            top-[2%]
            z-30
            truncate
            text-center
            font-cute
            text-lg
            text-of-text
          "
        >
          {title}
        </div>

        {/* Heart */}
        <div
          className="
            absolute
            inset-x-0
            top-[8%]
            z-30
            text-center
            font-nerd
            text-4xl
            text-of-stroke
          "
        >
          
        </div>

        {/* Date */}
        <time
          dateTime={date}
          className="
            absolute
            inset-x-0
            bottom-[4%]
            z-30
            text-center
            font-body
            text-sm
            text-of-text
          "
        >
          {date}
        </time>
      </article>

      <div className="relative aspect-[320/220]">
        <div className="pointer-events-none absolute inset-0">
          <DescriptionFrame />
        </div>

        <div
          className="
            relative
            z-10
            flex
            h-full
            items-center
            px-[11%]
            py-[10%]
          "
        >
          <p
            className="
              line-clamp-6
              font-body
              text-base
              leading-7
              text-of-text
            "
          >
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
}
