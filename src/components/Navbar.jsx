import { useState, useEffect } from "react";

const navItems = [
  { label: "Proyek", href: "#proyek" },
  { label: "Tentang", href: "#tentang" },
  { label: "Artikel", href: "#artikel" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[#09090b]/85 backdrop-blur-md border-b border-white/[0.07]"
          : "bg-[#09090b]/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#beranda"
          className="text-[15px] font-semibold tracking-tight text-zinc-100 hover:text-white transition-colors"
        >
          pyyt<span className="text-[#7b86ff]">.</span>dev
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
