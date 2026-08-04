"use client";

import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

type CodeBlockProps = {
  code: string;
  language: string;
};

export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <div className="group my-6 overflow-hidden rounded-lg border-2 border-of-stroke bg-[#FFDFEF] shadow-[0_12px_32px_rgba(210,0,98,0.10)]">
      <div className="flex h-10 items-center justify-between border-b-2 border-of-stroke bg-card px-4">
        <span className="font-code text-small text-of-techfont">
          {language}
        </span>
        <button
          type="button"
          onClick={copyCode}
          className="rounded-md border border-of-stroke px-3 py-1 font-code text-small text-of-nav-text transition-colors hover:bg-accent-soft hover:text-of-text"
        >
          {copied ? "copied" : "copy"}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={oneLight}
        PreTag="div"
        customStyle={{
          margin: 0,
          background: "transparent",
          padding: "20px",
        }}
        codeTagProps={{
          className: "font-code text-sm",
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
