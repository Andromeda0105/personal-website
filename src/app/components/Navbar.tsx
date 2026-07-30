import Link from "next/link";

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
        left: x - bleed * dx,
        top: y - h / 2 - bleed * dy,
        width: w + bleed * 2,
        height: h,
        transform: `rotate(${rotate}deg)`,
        transformOrigin: "left center",
      }}
    />
  );
}

function NavFill() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible"
      viewBox="0 0 584 96"
    >
      <polygon
        points="1,1 399,1 429,29 429,56 29,56 1,29"
        className="fill-card"
      />
      <polygon
        points="472,45 532,45 532,93 453,93 453,64"
        className="fill-card"
      />
    </svg>
  );
}

function NavText({
  href,
  x,
  y,
  children,
}: {
  href: string;
  x: number;
  y: number;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="absolute flex items-center gap-1 font-cute text-of-nav-text transition-colors duration-200 hover:text-of-nav-hover"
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

export function Navbar() {
  return (
    <header className="fixed left-1/2 top-8 z-50 w-fit -translate-x-1/2">
      <nav className="flex w-fit items-center">
        <div className="relative h-[96px] w-[584px]">
          <NavFill />
          <Line x={0} y={0} w={400} bleed={0} />
          <Line x={0} y={-0.5} w={30} rotate={-90} bleed={0} />
          <Line x={0} y={29} w={40} rotate={-45} bleed={0} />
          <Line x={28} y={57} w={400} rotate={0} />
          <Line x={400} y={0} w={42} rotate={-45} bleed={0} />
          <Line x={430} y={28} w={30} rotate={-90} bleed={0} />
          <Line x={415} y={13} w={100} rotate={0} bleed={0} />
          <Line x={493} y={11.8} w={33} rotate={-90} bleed={0} />
          <Line x={472} y={44} w={60} rotate={0} bleed={1} />
          <Line x={472} y={44} w={30} rotate={-135} bleed={0} />
          <Line x={452} y={64} w={30} rotate={-90} bleed={0} />
          <Line x={452} y={94} w={80} rotate={0} bleed={0} />
          <Line x={533} y={44} w={51} rotate={-90} bleed={0} />
          <Line x={264} y={0} w={40} rotate={-45} bleed={1} />
          <Line x={150} y={28} w={40} rotate={-45} bleed={0} />
          <NavText href="#about" x={47} y={13}>
            About Me
          </NavText>

          <NavText href="#projects" x={191} y={13}>
            Projects
          </NavText>

          <NavText href="#contact" x={320} y={13}>
            Contact
          </NavText>
          <NavText href="https://.../blog" x={473} y={56}>
            <span>blog</span>
            <span aria-hidden="true" className="inline-flex font-nerd">
              
            </span>
          </NavText>
        </div>

      </nav>
    </header>
  );
}
