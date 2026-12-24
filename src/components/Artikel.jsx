import { useEffect } from "react";

function Artikel({ selectedArtikel, onArtikelClick }) {
  useEffect(() => {
    if (!selectedArtikel) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onArtikelClick(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedArtikel, onArtikelClick]);

  if (!selectedArtikel) return null;

  return (
    <div
      onClick={() => onArtikelClick(null)}
      className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4 md:p-6"
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="bg-[#111114] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto relative"
      >
        <div className="sticky top-0 flex items-center justify-between px-6 md:px-8 py-4 bg-[#111114]/95 backdrop-blur-sm border-b border-white/[0.06]">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-[#808bf8]">{selectedArtikel.kategori}</span>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-400">{selectedArtikel.waktuBaca}</span>
          </div>
          <button
            type="button"
            onClick={() => onArtikelClick(null)}
            aria-label="Tutup artikel"
            className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:border-white/20 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="px-6 md:px-8 py-7 md:py-9">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-100 leading-snug mb-6">
            {selectedArtikel.judul}
          </h2>
          <div className="text-zinc-300 text-[15px] leading-8 whitespace-pre-line">
            {selectedArtikel.isi}
          </div>
        </div>
      </article>
    </div>
  );
}

export default Artikel;
