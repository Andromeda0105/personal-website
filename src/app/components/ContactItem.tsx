import Link from "next/link";

type ContactItemProps = {
  title: string;
  handle: string;
  href: string;
  icon: string;
};

export function ContactItem({ title, handle, href, icon }: ContactItemProps) {
  return (
    <Link
      href={href}
      className="group flex min-h-[60px] items-center border-b border-of-stroke px-5 transition-colors last:border-b-0 hover:bg-card"
    >
      <span className="w-28 font-tech text-small text-of-techfont">
        {title}
      </span>
      <span className="min-w-0 flex-1 text-center font-body text-body-big text-of-text">
        {handle}
      </span>
      <span
        aria-hidden="true"
        className="nerd-icon flex h-9 w-9 items-center justify-center text-body-big text-of-nav-text transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-of-nav-hover"
      >
        {icon}
      </span>
    </Link>
  );
}
