import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "./CodeBlock";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import "katex/dist/katex.min.css";
import { remarkSpoiler } from "@/lib/remark-spoiler";
import { Spoiler } from "@/app/components/blog/Spoiler";
import { createUniqueHeadingId } from "@/lib/toc";
import { withBasePath } from "@/lib/path";

type MarkdownProps = {
  children: string;
};

function getNodeText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(getNodeText).join("");
  }

  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return getNodeText(node.props.children);
  }

  return "";
}

export function Markdown({ children }: MarkdownProps) {
  const headingCounts = new Map<string, number>();

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath, remarkSpoiler]}
      rehypePlugins={[rehypeKatex, rehypeRaw]}
      components={{
        h1: ({ children }) => (
          <h1 className="mt-12 mb-6 font-cute text-4xl font-bold text-of-text">
            {children}
          </h1>
        ),

        h2: ({ children }) => (
          <h2
            id={createUniqueHeadingId(getNodeText(children), headingCounts)}
            className="scroll-mt-28 mt-10 mb-5 font-cute text-3xl font-bold text-of-text"
          >
            {children}
          </h2>
        ),

        h3: ({ children }) => (
          <h3
            id={createUniqueHeadingId(getNodeText(children), headingCounts)}
            className="scroll-mt-28 mt-8 mb-4 font-cute text-2xl font-bold text-of-text"
          >
            {children}
          </h3>
        ),

        h4: ({ children }) => (
          <h4 className="mt-6 mb-3 font-cute text-xl font-bold text-of-text">
            {children}
          </h4>
        ),

        h5: ({ children }) => (
          <h5 className="mt-5 mb-3 font-cute text-lg font-bold text-of-text">
            {children}
          </h5>
        ),

        h6: ({ children }) => (
          <h6 className="mt-5 mb-3 font-cute font-bold text-of-text">
            {children}
          </h6>
        ),

        p: ({ children }) => (
          <p className="my-4 font-body leading-7 text-black">
            {children}
          </p>
        ),

        strong: ({ children }) => (
          <strong className="font-bold text-of-accent">
            {children}
          </strong>
        ),

        em: ({ children }) => (
          <em className="italic text-black">
            {children}
          </em>
        ),

        del: ({ children }) => (
          <del className="opacity-60">
            {children}
          </del>
        ),

        a: ({ href, children }) => (
          <a
            href={href}
            className="text-of-accent underline underline-offset-4 hover:text-of-nav-hover"
          >
            {children}
          </a>
        ),

        img: ({ src, alt, title }) => (
          <img
            src={typeof src === "string" ? withBasePath(src) : undefined}
            alt={alt ?? ""}
            title={title}
            loading="lazy"
            className="
              my-6
              max-w-full
              rounded-lg
              border-2
              border-of-stroke
            "
          />
        ),


        ul: ({ children }) => (
          <ul className="my-4 ml-6 list-disc space-y-2">
            {children}
          </ul>
        ),

        ol: ({ children }) => (
          <ol className="my-4 ml-6 list-decimal space-y-2">
            {children}
          </ol>
        ),

        li: ({ children }) => (
          <li className="font-body text-black">
            {children}
          </li>
        ),

        blockquote: ({ children }) => (
          <blockquote
            className="
              my-6
              border-l-4
              border-of-accent
              bg-of-tag
              border-of-stroke
              px-5
              py-2
              italic
            "
          >
            {children}
          </blockquote>
        ),

        table: ({ children }) => (
          <div className="my-6 overflow-x-auto">
            <table
              className="
                w-full
                border-collapse
                overflow-hidden
                rounded-xl
                border-2
                border-of-stroke
              "
            >
              {children}
            </table>
          </div>
        ),

        thead: ({ children }) => (
          <thead className="bg-of-accent-soft">
            {children}
          </thead>
        ),

        th: ({ children }) => (
          <th
            className="
              border
              border-of-stroke
              px-4
              py-3
              text-left
              font-cute
              font-bold
              text-black
            "
          >
            {children}
          </th>
        ),

        td: ({ children }) => (
          <td
            className="
              border
              border-of-stroke
              px-4
              py-3
              font-body
              text-black"
          >
            {children}
          </td>
        ),

        details: ({ children }) => (
          <details
            className="
              group
              my-6
              overflow-hidden
              rounded-lg
              border-2
              border-of-stroke
              bg-pink-mist/70
              [&>:not(summary)]:mx-5
            "
          >
            {children}
          </details>
        ),

        summary: ({ children }) => (
          <summary
            className="
              flex
              cursor-pointer
              list-none
              items-center
              justify-between
              gap-4
              bg-card
              px-4
              py-3
              font-cute
              text-body-big
              text-of-text
              transition-colors
              hover:bg-accent-soft
              [&::-webkit-details-marker]:hidden
            "
          >
            <span>{children}</span>
            <span
              aria-hidden="true"
              className="
                flex
                size-7
                shrink-0
                items-center
                justify-center
                rounded-md
                border
                border-of-stroke
                bg-pink-mist
                font-body
                text-body-big
                font-bold
                text-of-text
                transition-transform
                group-open:rotate-90
              "
            >
              ▶
            </span>
          </summary>
        ),

        code({ children, className, ...props }) {
          const match = /language-(\w+)/.exec(className || "");

          if (match) {
            const code = String(children).replace(/\n$/, "");

            return (
              <CodeBlock code={code} language={match[1]} />
            );
          }

          return (
            <code
              className="rounded bg-of-card px-1.5 py-0.5 font-code text-sm"
              {...props}
            >
              {children}
            </code>
          );
        },

        pre: ({ children }) => <>{children}</>,

        mark: ({ children }) => (
          <Spoiler>{children}</Spoiler>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
