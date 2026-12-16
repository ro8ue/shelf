import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";

export const Route = createFileRoute("/")({ component: Home });

const TOOLS = [
  {
    href: "/loudness",
    title: "Loudness Meter",
    desc: "Check approximate LUFS and true peak of any audio file.",
    tag: "Audio",
  },
  {
    href: "/serp",
    title: "SERP Pixel Checker",
    desc: "See how your title and description will truncate in Google.",
    tag: "SEO",
  },
  {
    href: "/schema",
    title: "Schema Generator",
    desc: "Build valid JSON-LD for FAQ, Article, and Product pages.",
    tag: "SEO",
  },
  {
    href: "/image",
    title: "Image Resizer",
    desc: "Resize and compress images. Nothing leaves your browser.",
    tag: "Media",
  },
  {
    href: "/qr",
    title: "QR Code Generator",
    desc: "Create a downloadable QR code for any URL or text.",
    tag: "Utility",
  },
  {
    href: "/counter",
    title: "Word Counter",
    desc: "Live word, character, sentence, and reading-time counts.",
    tag: "Writing",
  },
];

function Home() {
  return (
    <div className="min-h-screen">
      <Nav current="/" />

      <main className="max-w-[1120px] mx-auto px-6 pb-20">
        <div className="pt-8 pb-10 max-w-[640px]">
          <h1 className="hero-title">
            Free tools that run entirely in your browser.
          </h1>
          <p className="text-[17px] leading-relaxed" style={{ color: "var(--color-muted)" }}>
            Six tools. Zero servers. Zero cost. Pick one from the bar above or the cards below.
          </p>
        </div>

        <div className="tool-grid">
          {TOOLS.map((t) => (
            <Link key={t.href} to={t.href} className="tool-card no-underline">
              <div className="tag">{t.tag}</div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </Link>
          ))}
        </div>

        <div className="mt-14 text-sm" style={{ color: "var(--color-muted)" }}>
          All processing happens locally. Your files never leave your device.
        </div>
      </main>
    </div>
  );
}
