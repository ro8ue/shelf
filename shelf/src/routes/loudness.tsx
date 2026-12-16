import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Nav } from "@/components/Nav";

export const Route = createFileRoute("/loudness")({ component: Loudness });

function Loudness() {
  const [fileName, setFileName] = useState("");
  const [result, setResult] = useState<{ lufs: string; peak: string; duration: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function analyze(file: File) {
    setBusy(true);
    setFileName(file.name);
    try {
      const ctx = new AudioContext();
      const buf = await file.arrayBuffer();
      const audio = await ctx.decodeAudioData(buf);
      const data = audio.getChannelData(0);
      const sampleRate = audio.sampleRate;
      const duration = audio.duration;

      // Simple RMS-based loudness approximation (not full ITU-R BS.1770)
      let sum = 0;
      let peak = 0;
      const step = Math.max(1, Math.floor(data.length / 200000));
      for (let i = 0; i < data.length; i += step) {
        const v = Math.abs(data[i]);
        if (v > peak) peak = v;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / (data.length / step));
      const lufsApprox = 20 * Math.log10(rms + 1e-10) - 0.691; // rough offset
      const peakDb = 20 * Math.log10(peak + 1e-10);

      setResult({
        lufs: lufsApprox.toFixed(1),
        peak: peakDb.toFixed(1),
        duration: duration.toFixed(1),
      });
      void ctx.close();
    } catch {
      setResult(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen">
      <Nav current="/loudness" />

      <main className="max-w-[720px] mx-auto px-6 pb-24">
        <h1
          className="text-4xl tracking-[-0.03em] font-normal mt-8 mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Loudness Meter
        </h1>
        <p className="mb-8" style={{ color: "var(--color-muted)" }}>
          Approximate integrated loudness and true peak. Processed entirely in your browser.
        </p>

        <div className="panel">
          <input
            ref={inputRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void analyze(f);
            }}
          />
          <button className="btn" onClick={() => inputRef.current?.click()} disabled={busy}>
            {busy ? "Analyzing…" : "Choose audio file"}
          </button>
          {fileName && (
            <div className="mt-4 text-sm" style={{ color: "var(--color-muted)" }}>
              {fileName}
            </div>
          )}

          {result && (
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div>
                <div className="label">Approx. LUFS</div>
                <div className="text-3xl font-semibold tracking-tight">{result.lufs}</div>
              </div>
              <div>
                <div className="label">True peak</div>
                <div className="text-3xl font-semibold tracking-tight">{result.peak} dB</div>
              </div>
              <div>
                <div className="label">Duration</div>
                <div className="text-3xl font-semibold tracking-tight">{result.duration}s</div>
              </div>
            </div>
          )}

          <p className="mt-8 text-xs" style={{ color: "var(--color-muted)" }}>
            This is a simplified RMS-based estimate, not a full BS.1770 loudness meter. Good enough for quick checks.
          </p>
        </div>
      </main>
    </div>
  );
}
