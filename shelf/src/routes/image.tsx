import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Nav } from "@/components/Nav";

export const Route = createFileRoute("/image")({ component: ImageTool });

function ImageTool() {
  const [preview, setPreview] = useState("");
  const [width, setWidth] = useState(1200);
  const [quality, setQuality] = useState(0.8);
  const [outUrl, setOutUrl] = useState("");
  const [outSize, setOutSize] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    const url = URL.createObjectURL(file);
    setPreview(url);
    setOutUrl("");
  }

  function process() {
    if (!preview) return;
    const img = new Image();
    img.onload = () => {
      const ratio = img.height / img.width;
      const w = Math.min(width, img.width);
      const h = Math.round(w * ratio);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const u = URL.createObjectURL(blob);
          setOutUrl(u);
          setOutSize(`${(blob.size / 1024).toFixed(0)} KB`);
        },
        "image/jpeg",
        quality,
      );
    };
    img.src = preview;
  }

  return (
    <div className="min-h-screen">
      <Nav current="/image" />

      <main className="max-w-[720px] mx-auto px-6 pb-24">
        <h1
          className="text-4xl tracking-[-0.03em] font-normal mt-8 mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Image Resizer
        </h1>
        <p className="mb-8" style={{ color: "var(--color-muted)" }}>
          Resize and compress images locally. Nothing is uploaded.
        </p>

        <div className="panel space-y-5">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
          <button className="btn" onClick={() => inputRef.current?.click()}>
            Choose image
          </button>

          {preview && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Max width (px)</label>
                  <input
                    className="input"
                    type="number"
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value) || 1200)}
                  />
                </div>
                <div>
                  <label className="label">JPEG quality</label>
                  <input
                    className="input"
                    type="number"
                    step="0.05"
                    min="0.3"
                    max="1"
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value) || 0.8)}
                  />
                </div>
              </div>
              <button className="btn" onClick={process}>
                Resize & compress
              </button>
            </>
          )}

          {outUrl && (
            <div className="mt-4">
              <div className="text-sm mb-3" style={{ color: "var(--color-muted)" }}>
                Output: {outSize}
              </div>
              <a href={outUrl} download="resized.jpg" className="btn">
                Download
              </a>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
