import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import QRCode from "qrcode";
import { Nav } from "@/components/Nav";

export const Route = createFileRoute("/qr")({ component: QrTool });

function QrTool() {
  const [text, setText] = useState("https://");
  const [dataUrl, setDataUrl] = useState("");
  const [size, setSize] = useState(320);

  async function generate() {
    if (!text.trim()) return;
    try {
      const url = await QRCode.toDataURL(text.trim(), {
        width: size,
        margin: 2,
        color: { dark: "#0f1115", light: "#ffffff" },
      });
      setDataUrl(url);
    } catch {
      setDataUrl("");
    }
  }

  return (
    <div className="min-h-screen">
      <Nav current="/qr" />
      <main className="max-w-[720px] mx-auto px-6 pb-24">
        <h1
          className="text-4xl tracking-[-0.03em] font-normal mt-8 mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          QR Code Generator
        </h1>
        <p className="mb-8" style={{ color: "var(--color-muted)" }}>
          Create a QR code for any URL or text. Generated entirely in your browser.
        </p>

        <div className="panel space-y-5">
          <div>
            <label className="label">Text or URL</label>
            <input
              className="input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://example.com"
            />
          </div>
          <div>
            <label className="label">Size (px)</label>
            <input
              className="input"
              type="number"
              min={128}
              max={1024}
              value={size}
              onChange={(e) => setSize(Number(e.target.value) || 320)}
            />
          </div>
          <button className="btn" onClick={() => void generate()}>
            Generate QR
          </button>

          {dataUrl && (
            <div className="mt-6 flex flex-col items-start gap-4">
              <img src={dataUrl} alt="QR code" className="rounded-xl border border-[var(--color-line)]" />
              <a href={dataUrl} download="qrcode.png" className="btn">
                Download PNG
              </a>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
