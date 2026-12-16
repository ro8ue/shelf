import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Nav } from "@/components/Nav";

export const Route = createFileRoute("/schema")({ component: Schema });

type Kind = "faq" | "article" | "product";

function Schema() {
  const [kind, setKind] = useState<Kind>("faq");
  const [q1, setQ1] = useState("Is this tool free?");
  const [a1, setA1] = useState("Yes. Everything runs in your browser. No account required.");
  const [headline, setHeadline] = useState("Free Browser Tools");
  const [author, setAuthor] = useState("Shelf");

  const json = useMemo(() => {
    if (kind === "faq") {
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: q1,
            acceptedAnswer: { "@type": "Answer", text: a1 },
          },
        ],
      };
    }
    if (kind === "article") {
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline,
        author: { "@type": "Person", name: author },
        datePublished: new Date().toISOString().slice(0, 10),
      };
    }
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: headline,
      description: a1,
    };
  }, [kind, q1, a1, headline, author]);

  const text = JSON.stringify(json, null, 2);

  function copy() {
    void navigator.clipboard.writeText(text);
  }

  return (
    <div className="min-h-screen">
      <Nav current="/schema" />

      <main className="max-w-[800px] mx-auto px-6 pb-24">
        <h1
          className="text-4xl tracking-[-0.03em] font-normal mt-8 mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Schema Generator
        </h1>
        <p className="mb-8" style={{ color: "var(--color-muted)" }}>
          Build valid JSON-LD. Copy the script tag and paste it into your page.
        </p>

        <div className="panel space-y-5">
          <div className="flex gap-2">
            {(["faq", "article", "product"] as Kind[]).map((k) => (
              <button
                key={k}
                className={kind === k ? "btn" : "btn btn-ghost"}
                onClick={() => setKind(k)}
              >
                {k.toUpperCase()}
              </button>
            ))}
          </div>

          {kind === "faq" && (
            <>
              <div>
                <label className="label">Question</label>
                <input className="input" value={q1} onChange={(e) => setQ1(e.target.value)} />
              </div>
              <div>
                <label className="label">Answer</label>
                <textarea className="textarea" rows={3} value={a1} onChange={(e) => setA1(e.target.value)} />
              </div>
            </>
          )}
          {kind === "article" && (
            <>
              <div>
                <label className="label">Headline</label>
                <input className="input" value={headline} onChange={(e) => setHeadline(e.target.value)} />
              </div>
              <div>
                <label className="label">Author</label>
                <input className="input" value={author} onChange={(e) => setAuthor(e.target.value)} />
              </div>
            </>
          )}
          {kind === "product" && (
            <>
              <div>
                <label className="label">Name</label>
                <input className="input" value={headline} onChange={(e) => setHeadline(e.target.value)} />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="textarea" rows={3} value={a1} onChange={(e) => setA1(e.target.value)} />
              </div>
            </>
          )}

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label mb-0">JSON-LD</label>
              <button className="btn" onClick={copy}>
                Copy
              </button>
            </div>
            <pre className="mono p-4 rounded-xl overflow-auto" style={{ background: "#0f1115" }}>
              {text}
            </pre>
          </div>
        </div>
      </main>
    </div>
  );
}
