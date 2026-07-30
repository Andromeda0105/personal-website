import Link from "next/link";
import { Tag } from "./Tag";
function Line({
  x,
  y,
  w,
  rotate = 0,
  h = 2,
  bleed =1,
}: {
  x: number;
  y: number;
  w: number;
  rotate?: number;
  h?: number;
  bleed?: number;
}) {
  const rad = (rotate * Math.PI) / 180;
  const dx = Math.cos(rad);
  const dy = Math.sin(rad);
  rotate = - rotate

  return (
    <span
      aria-hidden="true"
      className="absolute block bg-accent color-of-stroke"
      style={{
        left: x  - bleed * dx,
        top: y + w * dy - h / 2 - bleed * dy,
        width: w + bleed * 2,
        height: h,
        transform: `rotate(${rotate}deg)`,
        transformOrigin: "left center",
      }}
    />
  );
}

function NavText({
  is_href,
  href,
  x,
  y,
  children,
  font,
}: {
  is_href: boolean;
  href: string;
  x: number;
  y: number;
  children: React.ReactNode;
  font: string
}) {
  if(is_href){
    return (
      <Link
        href={href}
        className={`absolute flex items-center gap-1 ${font} text-of-nav-text transition-colors duration-200 hover:text-of-nav-hover`}
        style={{
          left: x,
          top: y,
          fontSize: 20,
          lineHeight: "32px",
        }}
      >
        {children}
      </Link>
    );
  }
    <p
      className={`absolute flex items-center gap-1 ${font} text-of-nav-text transition-colors duration-200 hover:text-of-nav-hover`}
      style={{
        left: x,
        top: y,
        fontSize: 20,
        lineHeight: "32px",
      }}
    >
      {children}
    </p>
}

type ProjectCardProps = {
  id: string;
  title: string;
  description?: string;
  href: string;
  tags?: string[];
  frontside?: boolean;
};

// base on (215, 350)
export function ProjectCard({
  id,
  title,
  description,
  href,
  tags = [],
  frontside = true,
}: ProjectCardProps) {
  const frontClassName = frontside
    ? "opacity-100 group-hover:opacity-0"
    : "opacity-0 group-hover:opacity-100";
  const backClassName = frontside
    ? "opacity-0 group-hover:opacity-100"
    : "opacity-100 group-hover:opacity-0";

  return (
    <section className="group relative h-[160px] w-full">
      <svg
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[128px] w-[436px] -translate-x-1/2 overflow-visible"
        viewBox="0 0 436 128"
      >
        <polygon
          points="111,33 324,33 434,54 434,94 324,113 111,113 1,94 1,54"
          className="fill-card"
        />
        <polygon
          points="111,33 324,33 434,54 434,94 324,113 111,113 1,94 1,54"
          className="fill-transparent stroke-of-stroke"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <p className="absolute left-1/2 top-2 -translate-x-1/2 font-tech text-body text-of-techfont">
        {id}
      </p>
      <div
        className={`absolute inset-0 transition-opacity duration-200 ${frontClassName}`}
      >
        <p
          className="absolute left-1/2 top-[30px] w-[280px] -translate-x-1/2 text-center font-cute text-body-big text-of-text transition-colors hover:text-of-nav-hover"
        >
          {title}
        </p>
        {description ? (
          <p className="absolute left-1/2 top-[60px] w-[280px] -translate-x-1/2 text-center font-body text-body text-of-text">
            {description}
          </p>
        ) : null}
      </div>
      <div
        className={`absolute left-1/2 top-[42px] flex w-[340px] -translate-x-1/2 flex-wrap items-center justify-center transition-opacity duration-200 ${backClassName}`}
      >
        {tags.length > 0 ? (
          tags.map((tag) => (
            <Tag
              key={tag}
              className="border border-of-stroke text-small [background-color:var(--color-accent-soft)]"
            >
              {tag}
            </Tag>
          ))
        ) : (
          <p className="font-body text-body text-of-text">no tags yet</p>
        )}
      </div>
      <Link
        href={href}
        className="absolute left-1/2 top-[110px] -translate-x-1/2 font-tech text-body text-of-techfont"
      >
        link
      </Link>
    </section>
  );
}
