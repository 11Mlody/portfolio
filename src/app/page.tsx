import Link from "next/link";

const NAV_LINKS = [
  { label: "Index", href: "/" },
  { label: "Email", href: "mailto:hello@example.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
];

const LATEST = [
  { title: "Projekt 01", href: "#" },
  { title: "Projekt 02", href: "#" },
  { title: "Projekt 03", href: "#" },
  { title: "Projekt 04", href: "#" },
  { title: "Projekt 05", href: "#" },
];

export default function Home() {
  return (
    <>
      <nav className="fixed top-0 w-full bg-white p-2">
        <div className="mx-auto flex w-full max-w-[720px] items-center justify-between px-4">
          <Link href="/" className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#2f2f2f]">
            mateusz.dev
          </Link>
          <div className="flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#2f2f2f]">
            {NAV_LINKS.map((link, i) => (
              <span key={link.label} className="flex items-center gap-2">
                {i > 0 && <span className="text-[#4d4d4d]">·</span>}
                <a href={link.href} className="hover:text-[#4d4d4d]">
                  {link.label}
                </a>
              </span>
            ))}
          </div>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-[720px] px-4 pt-32">
        <header className="mb-6 text-balance">
          <h1 className="text-[clamp(3rem,8vw,4.4rem)] leading-[1.05] font-light tracking-[-0.02em] text-[#2f2f2f]">
            Mateusz Podkościelny
          </h1>
          <p className="mt-4 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#2f2f2f]">
            Frontend Developer
          </p>
          <p className="mt-2 text-[20px] leading-snug font-light text-[#2f2f2f]">
            Crafting interfaces, prototypes, and experiments for the web. Known for
            making complex ideas approachable, that leave you wondering, &ldquo;Wait,
            how did you do that?&rdquo;. I speak at{" "}
            <a href="#" className="underline underline-offset-4 hover:text-[#4d4d4d]">
              conferences
            </a>{" "}
            around the world. Worked at{" "}
            <a href="#" className="underline underline-offset-4 hover:text-[#4d4d4d]">
              Google
            </a>{" "}
            and{" "}
            <a href="#" className="underline underline-offset-4 hover:text-[#4d4d4d]">
              Vercel
            </a>
            .
          </p>
        </header>

        <section className="w-full max-w-full">
          <h2 className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#4d4d4d]">
            Latest
          </h2>
          <ul className="mt-2">
            {LATEST.map((item) => (
              <li key={item.title}>
                <a
                  href={item.href}
                  className="block font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#2f2f2f] hover:text-[#4d4d4d]"
                >
                  {item.title}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#"
                className="block font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#4d4d4d] hover:text-[#2f2f2f]"
              >
                View all
              </a>
            </li>
          </ul>
        </section>

        <footer className="mb-8 mt-14 w-full">
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#4d4d4d]">
            © 2026 Mateusz · Rev 0.1.0 · Viewport 1280×715
          </p>
        </footer>
      </main>
    </>
  );
}
