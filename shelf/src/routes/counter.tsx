import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Nav } from "@/components/Nav";

export const Route = createFileRoute("/counter")({ component: Counter });

function Counter() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, "").length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter(Boolean).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter(Boolean).length : 0;
    const readingMins = Math.max(1, Math.round(words / 200)) || 0;
    return { words, chars, charsNoSpace, sentences, paragraphs, readingMins };
  }, [text]);

  return (
    <div className="min-h-screen">
      <Nav current="/counter" />
      <main className="max-w-[800px] mx-auto px-6 pb-24">
        <h1
          className="text-4xl tracking-[-0.03em] font-normal mt-8 mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Word Counter
        </h1>
        <p className="mb-8" style={{ color: "var(--color-muted)" }}>
          Live word, character, and reading-time counts. Everything stays in your browser.
        </p>

        <div className="panel space-y-5">
          <textarea
            className="textarea"
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or type your text…"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
            <Stat label="Words" value={stats.words} />
            <Stat label="Characters" value={stats.chars} />
            <Stat label="No spaces" value={stats.charsNoSpace} />
            <Stat label="Sentences" value={stats.sentences} />
            <Stat label="Paragraphs" value={stats.paragraphs} />
            <Stat label="Reading time" value={`${stats.readingMins} min`} />
          </div>
        </div>
      </main>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <div className="label">{label}</div>
      <div className="text-2xl font-semibold tracking-tight">{value}</div>
    </div>
  );
}
