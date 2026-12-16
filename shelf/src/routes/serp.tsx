import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Nav } from "@/components/Nav";

export const Route = createFileRoute("/serp")({ component: Serp });

function measure(text: string, size: number, weight: number): number {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return 0;
  ctx.font = `${weight} ${size}px Inter, system-ui, sans-serif`;
  return ctx.measureText(text).width;
}

function Serp() {
  const [title, setTitle] = useState("Free Loudness Meter — Check Audio LUFS in Your Browser");
  const [desc, setDesc] = useState(
    "Analyze integrated loudness and true peak of any audio file. Completely free, runs locally, nothing uploaded.",
  );
  const [titlePx, setTitlePx] = useState(0);
  const [descPx, setDescPx] = useState(0);

  useEffect(() => {
    setTitlePx(Math.round(measure(title, 20, 500)));
    setDescPx(Math.round(measure(desc, 14, 400)));
  }, [title, desc]);

  const titleOk = titlePx <= 580;
  const descOk = descPx <= 920;

  return (
    <div className="min-h-screen">
      <Nav current="/serp" />

      <main className="max-w-[800px] mx-auto px-6 pb-24">
        <h1
          className="text-4xl tracking-[-0.03em] font-normal mt-8 mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          SERP Pixel Checker
        </h1>
        <p className="mb-8" style={{ color: "var(--color-muted)" }}>
          Desktop title limit ≈ 580px. Description limit ≈ 920px. Mobile is tighter.
        </p>

        <div className="panel space-y-5">
          <div>
            <label className="label">Title</label>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
            <div className="mt-2 text-sm" style={{ color: titleOk ? "#8fdb5a" : "#ff6b6b" }}>
              {titlePx}px {titleOk ? "— fits" : "— will truncate"}
            </div>
          </div>
          <div>
            <label className="label">Description</label>
            <textarea className="textarea" rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} />
            <div className="mt-2 text-sm" style={{ color: descOk ? "#8fdb5a" : "#ff6b6b" }}>
              {descPx}px {descOk ? "— fits" : "— will truncate"}
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl" style={{ background: "#0f1115" }}>
            <div className="text-xs mb-1" style={{ color: "#9aa0a6" }}>
              example.com › tools › loudness
            </div>
            <div className="text-[#8ab4f8] text-lg leading-snug mb-1 truncate">{title}</div>
            <div className="text-sm leading-relaxed" style={{ color: "#bdc1c6" }}>
              {desc}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
