const Footer = () => {
  return (
    <footer className="border-t border-white/[0.07] mt-24">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-zinc-200">
            Muhammad Iqbal Patih
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            © {new Date().getFullYear()} Pyyt.dev · Indonesia
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-400">
          <a
            href="https://github.com/patihpyyt"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#808bf8] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://instagram.com/pyyt87_"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#808bf8] transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://wa.me/6283893611581"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#808bf8] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="mailto:ppatih99@gmail.com"
            className="hover:text-[#808bf8] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
