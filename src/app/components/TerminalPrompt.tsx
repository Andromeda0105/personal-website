"use client";

import { SubmitEvent, useEffect, useMemo, useRef, useState } from "react";

type TerminalEntry = {
  id: number;
  prompt: string;
  response: string;
};

const cannedResponses = [
  "hi, i am still wiring this place together.",
  "try asking about projects, blog, contact, or tools.",
  "cute website, right?",
  "",
];

function getResponse(input: string) {
  const normalized = input.trim().toLowerCase();

  if (!normalized) {
    return "type something first.";
  }

  if (normalized.includes("project")) {
    return "projects are being collected here.";
  }

  if (normalized.includes("blog")) {
    return "the blog link is in the nav. longer notes and build logs belong there.";
  }

  if (normalized.includes("contact")) {
    return "contact link is also in nav";
  }

  if (normalized === "help") {
    return "supported command: projects, blog, contact, tools, clear, hello.";
  }

  if (normalized.includes("tool")) {
    return "current stack: Next.js, React, Tailwind CSS, and a few carefully chosen fonts.";
  }

  if (normalized.includes("hello")) {
    return "hello, I am Andromeda";
  }

  if (normalized.includes("meow")) {
    return "nyanya";
  }

  return cannedResponses[input.length % cannedResponses.length];
}

export function TerminalPrompt() {
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 0,
      prompt: "help",
      response: "supported command: projects, blog, contact, ls, tools, clear, hello.",
    },
  ]);
  const outputRef = useRef<HTMLDivElement>(null);

  const statusText = useMemo(() => {
    return entries.length > 1 ? `${entries.length} lines` : "ready";
  }, [entries.length]);

  useEffect(() => {
    const output = outputRef.current;

    if (!output) {
      return;
    }

    output.scrollTop = output.scrollHeight;
  }, [entries]);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const prompt = value.trim();

    if (prompt.toLowerCase() === "clear") {
      setEntries([]);
      setValue("");
      return;
    }

    setEntries((current) => [
      ...current,
      {
        id: Date.now(),
        prompt,
        response: getResponse(prompt),
      },
    ]);
    setValue("");
  }

  return (
    <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl items-center px-4 pt-20">
      <div className="flex h-[430px] w-full flex-col overflow-hidden rounded-lg border-2 border-of-stroke bg-[#2b2430] shadow-[0_18px_55px_rgba(210,0,98,0.16)]">
        <div className="flex h-11 items-center justify-between border-b-2 border-of-stroke bg-card px-4">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-accent" />
            <span className="h-3 w-3 rounded-full bg-accent-cyan" />
            <span className="h-3 w-3 rounded-full bg-accent-purple" />
          </div>
          <span className="font-code text-small text-muted">{statusText}</span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col space-y-5 px-5 py-5 font-code text-body text-[#ffeef4]">
          <div>
            <p className="text-accent-soft">andromeda@m31:~$ hello</p>
            <p className="mt-1 text-[#f9d7e5]">hello, I am Andromeda.</p>
          </div>

          <div
            ref={outputRef}
            className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1"
          >
            {entries.map((entry) => (
              <div key={entry.id} className="space-y-1">
                <p>
                  <span className="text-accent-cyan">$</span>{" "}
                  <span>{entry.prompt}</span>
                </p>
                <p className="text-[#f5b6cf]">{entry.response}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <label htmlFor="terminal-input" className="text-accent-cyan">
              $
            </label>
            <input
              id="terminal-input"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-[#fff7fb] outline-none placeholder:text-[#b8899d]"
              placeholder="type help..."
              autoComplete="off"
            />
            <button
              type="submit"
              className="rounded-md border border-accent px-3 py-1 text-small text-accent-soft transition-colors hover:bg-accent hover:text-[#2b2430]"
            >
              enter
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
