import { useState } from "react";

const navItems = [
  { label: "Tentang", href: "#tentang" },
  { label: "Proyek", href: "#proyek" },
  { label: "Stack", href: "#tools" },
  { label: "Artikel", href: "#artikel" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{ position: "fixed", top: 0, left: 0, right: 0 }}
      className="z-50 w-full bg-[#09090b]/80 backdrop-blur-md"
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#beranda"
          style={{ fontFamily: "var(--font-brand)" }}
          className="text-[1.15rem] font-bold tracking-tight text-zinc-50 hover:text-white transition-colors"
        >
          Pyyt<span className="text-[#7b86ff]">.</span>dev
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-400 hover:text-[#808bf8] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#kontak"
            className="text-sm font-medium px-4 py-2 rounded-lg bg-[#5865F2] text-white hover:bg-[#4752C4] transition-colors"
          >
            Kontak
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 text-zinc-300 hover:text-white"
        >
          <span
            className={`w-4 h-[1.5px] bg-current transition-transform duration-200 ${
              menuOpen ? "rotate-45 translate-y-[3.5px]" : ""
            }`}
          />
          <span
            className={`w-4 h-[1.5px] bg-current transition-transform duration-200 ${
              menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/[0.07] bg-[#09090b]">
          <div className="max-w-5xl mx-auto px-6 py-5 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-zinc-400 hover:text-[#808bf8] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex justify-center text-sm font-medium px-4 py-2.5 rounded-lg bg-[#5865F2] text-white hover:bg-[#4752C4] transition-colors"
            >
              Kontak
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
