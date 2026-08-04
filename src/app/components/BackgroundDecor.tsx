function PixelSparkle({
  className = "",
  size = 48,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`absolute ${className}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
    >
      <path
        d="M22 4H26V18H40V22H26V26H22V22H8V18H22V4Z"
        className="fill-accent"
        opacity="0.42"
      />
      <path
        d="M18 26H22V36H18V40H14V36H18V26ZM26 26H30V36H34V40H30V36H26V26Z"
        className="fill-accent-purple"
        opacity="0.34"
      />
    </svg>
  );
}

function PixelChip({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`absolute ${className}`}
      width="96"
      height="64"
      viewBox="0 0 96 64"
      fill="none"
    >
      <path
        d="M16 12H80V52H16V12Z"
        className="fill-card stroke-of-stroke"
        strokeWidth="2"
      />
      <path
        d="M28 24H68V28H28V24ZM28 36H52V40H28V36Z"
        className="fill-of-nav-text"
        opacity="0.72"
      />
      <path
        d="M8 20H16M8 32H16M8 44H16M80 20H88M80 32H88M80 44H88"
        className="stroke-of-stroke"
        strokeWidth="2"
      />
    </svg>
  );
}

function PixelCat({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`absolute ${className}`}
      width="88"
      height="72"
      viewBox="0 0 88 72"
      fill="none"
    >
      <path
        d="M18 18H26V26H30V18H58V26H62V18H70V54H66V62H22V54H18V18Z"
        className="fill-card stroke-of-stroke"
        strokeWidth="2"
        opacity="0.78"
      />
      <path
        d="M30 38H36V44H30V38ZM52 38H58V44H52V38Z"
        className="fill-of-text"
        opacity="0.72"
      />
      <path
        d="M42 46H46V50H42V46ZM34 52H54V56H34V52Z"
        className="fill-of-nav-text"
        opacity="0.72"
      />
      <path
        d="M14 34H26M14 42H26M62 34H74M62 42H74"
        className="stroke-of-stroke"
        strokeWidth="2"
        opacity="0.72"
      />
      <path
        d="M24 24H30V30H24V24ZM58 24H64V30H58V24Z"
        fill="#fff7fb"
        opacity="0.78"
      />
    </svg>
  );
}

function PixelHeart({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`absolute ${className}`}
      width="64"
      height="56"
      viewBox="0 0 64 56"
      fill="none"
    >
      <path
        d="M12 8H24V14H30V8H42V14H48V26H42V32H36V38H30V44H24V38H18V32H12V26H6V14H12V8Z"
        className="fill-accent-soft stroke-of-stroke"
        strokeWidth="2"
        opacity="0.62"
      />
      <path d="M14 14H22V20H14V14Z" fill="#fff7fb" opacity="0.72" />
    </svg>
  );
}

function PixelSignal({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`absolute ${className}`}
      width="92"
      height="72"
      viewBox="0 0 92 72"
      fill="none"
    >
      <path
        d="M18 54H74M30 42H62M40 30H52"
        className="stroke-accent-cyan"
        strokeWidth="4"
        opacity="0.38"
      />
      <path
        d="M42 54H50V62H42V54Z"
        className="fill-accent-purple"
        opacity="0.42"
      />
    </svg>
  );
}

type DecorPros = {
  detail: boolean
}

export function BackgroundDecor(
  {detail = true}: DecorPros
) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-pixel-grid opacity-80" />
      <div className="absolute inset-0 bg-pixel-dots opacity-55" />
      {detail ?
        <>
          <PixelCat className="left-[7vw] top-[16vh] -rotate-6" />
          <PixelCat className="right-[9vw] top-[42vh] rotate-6 scale-90" />
          <PixelSparkle className="bottom-[12vh] left-[18vw] -rotate-12" size={32} />
          <PixelChip className="right-[8vw] top-[18vh] rotate-6 opacity-70" />
          <PixelHeart className="bottom-[16vh] right-[14vw] -rotate-6" />
          <PixelSignal className="left-[7vw] top-[58vh] opacity-80" />
        </>:
        null
      }
    </div>
  );
}
