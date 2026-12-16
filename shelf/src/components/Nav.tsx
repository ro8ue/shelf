import { Link } from "@tanstack/react-router";

const TOOLS = [
  { href: "/", label: "All" },
  { href: "/loudness", label: "Loudness" },
  { href: "/serp", label: "SERP" },
  { href: "/schema", label: "Schema" },
  { href: "/image", label: "Image" },
  { href: "/qr", label: "QR" },
  { href: "/counter", label: "Counter" },
];

export function Nav({ current }: { current?: string }) {
  return (
    <nav className="shelf-nav">
      <Link to="/" className="shelf-brand no-underline">
        <div className="shelf-mark">S</div>
        Shelf
      </Link>
      <div className="shelf-links">
        {TOOLS.map((t) => (
          <Link
            key={t.href}
            to={t.href}
            className={current === t.href ? "active" : ""}
          >
            {t.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
