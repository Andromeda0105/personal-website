"use client";

import { useState, type ReactNode } from "react";

type SpoilerProps = {
  children: ReactNode;
};

export function Spoiler({ children }: SpoilerProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={revealed}
      aria-label={
        revealed
          ? "再次點擊以隱藏內容"
          : "點擊顯示隱藏內容"
      }
      onClick={() => setRevealed((value) => !value)}
      className={`
        inline
        cursor-pointer
        rounded-[5px]
        px-1.5
        py-0.5
        align-baseline
        transition-colors
        ${
          revealed
            ? "bg-of-card text-black"
            : "select-none bg-of-tag text-transparent hover:bg-of-accent"
        }
      `}
    >
      <span aria-hidden={!revealed}>
        {children}
      </span>
    </button>
  );
}
