import { useEffect, useState } from "react";
import DataImage, { listTools, listProyek, listArtikel } from "./data";
import Artikel from "./components/Artikel";
import TechStack from "./components/TechStack";

const heroFocus = [
  "sistem informasi",
  "aplikasi web custom",
  "platform bisnis",
  "antarmuka digital",
];

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedArtikel, setSelectedArtikel] = useState(null);
  const [focusIndex, setFocusIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % heroFocus.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div>
      {/* HERO dengan foto tersamar di sisi kanan */}
      <section className="relative overflow-hidden border-b border-white/[0.07]">
        {/* Background portrait subtle & moody */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src={DataImage.gwImage}
            alt=""
            aria-hidden="true"
            className="absolute right-0 md:right-[4%] lg:right-[8%] -bottom-[16%] md:-bottom-[22%] h-[118%] md:h-[128%] w-auto object-contain opacity-25 md:opacity-35 grayscale-[30%] contrast-110"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 25%, black 80%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 25%, black 80%, transparent 100%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-[#09090b]/60" />
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#5865F2]/[0.1] blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 pt-20 md:pt-28 pb-24 md:pb-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] font-semibold tracking-tight text-zinc-50 leading-[1.08]">
              Muhammad Iqbal <span className="text-[#7b86ff]">Patih</span>
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mt-5 max-w-lg">
              Mengerjakan{" "}
              <span
                key={focusIndex}
                className="animate-fade-slide inline-block text-zinc-100 font-medium border-b border-[#5865F2]/70 pb-0.5"
              >
                {heroFocus[focusIndex]}
              </span>{" "}
              dari tahap sketsa sampai live di server.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-9">
              <a
                href="https://wa.me/6283893611581?text=Halo%20saya%20tertarik%20dengan%20jasa%20pembuatan%20website%20Anda"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-[#5865F2] text-white text-sm font-medium hover:bg-[#4752C4] transition-colors"
              >
                Hubungi via WhatsApp
              </a>
              <a
                href="#proyek"
                className="px-5 py-2.5 rounded-lg border border-white/15 bg-white/[0.03] text-zinc-200 text-sm font-medium hover:border-[#5865F2]/60 hover:text-white transition-colors"
              >
                Lihat Proyek
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6">
        {/* TENTANG */}
        <section id="tentang" className="py-20 scroll-mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50 mb-8">
            Tentang
          </h2>

          <div className="grid md:grid-cols-[1.25fr_1fr] gap-10 md:gap-14 items-start">
            <div>
              <p className="text-lg sm:text-xl font-medium text-zinc-100 leading-snug">
                Kode terbaik adalah yang dampak yang terasa langsung di sekitar kita.
              </p>
              <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed mt-3.5">
                Saya <span className="text-zinc-200 font-medium">Muhammad Iqbal Patih</span>.
                Saya membangun website dan sistem digital agar proses yang awalnya lambat
                dan rumit bisa berjalan lebih rapi, transparan, dan mudah diakses siapa saja.
              </p>
              <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed mt-3">
                Bagi saya, tampilan yang tenang dan struktur backend yang solid sama
                pentingnya. Keduanya harus berjalan beriringan supaya setiap aplikasi yang
                dibuat bukan cuma enak dilihat, tapi juga benar-benar bisa diandalkan dalam
                jangka panjang.
              </p>
            </div>

            <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                <span className="text-zinc-500">Misi</span>
                <span className="text-zinc-200">Solusi digital untuk masalah nyata</span>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                <span className="text-zinc-500">Bidang</span>
                <span className="text-zinc-200">Sistem Informasi, Layanan Publik &amp; Web App</span>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                <span className="text-zinc-500">Domisili</span>
                <span className="text-zinc-200">Indonesia (Remote)</span>
              </div>
            </div>
          </div>
        </section>

        {/* PROYEK */}
        <section id="proyek" className="py-20 border-t border-white/[0.07] scroll-mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
              Proyek
            </h2>
            <p className="text-sm text-zinc-400 max-w-sm">
              Beberapa website dan sistem informasi yang pernah saya kerjakan.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {listProyek.map((proyek) => (
              <div
                key={proyek.id}
                className="group rounded-2xl border border-white/[0.08] bg-[#111114] overflow-hidden hover:border-[#5865F2]/40 transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(proyek.gambar)}
                  aria-label={`Perbesar preview ${proyek.nama}`}
                  className="aspect-[16/10] w-full overflow-hidden bg-zinc-950 block text-left"
                >
                  <img
                    src={proyek.gambar}
                    alt={proyek.nama}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </button>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold text-zinc-100 leading-snug group-hover:text-[#949cf7] transition-colors">
                      {proyek.nama}
                    </h3>
                    {proyek.link ? (
                      <a
                        href={proyek.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#808bf8] hover:text-[#9ea7ff] shrink-0 inline-flex items-center gap-1 border border-[#5865F2]/30 bg-[#5865F2]/10 rounded-md px-2.5 py-1 hover:border-[#5865F2]/60 transition-colors"
                      >
                        Buka ↗
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedImage(proyek.gambar)}
                        className="text-xs font-medium text-zinc-400 hover:text-zinc-200 shrink-0 border border-white/10 rounded-md px-2.5 py-1 hover:border-white/20 transition-colors"
                      >
                        Preview
                      </button>
                    )}
                  </div>

                  <p className="text-sm text-zinc-400 leading-relaxed mt-2.5 mb-5 flex-1">
                    {proyek.desk}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {proyek.tools.map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono text-zinc-400 bg-white/[0.04] border border-white/[0.06]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TECH STACK */}
        <section id="tools" className="py-20 border-t border-white/[0.07] scroll-mt-16">
          <TechStack tools={listTools} />
        </section>

        {/* ARTIKEL */}
        <section id="artikel" className="py-20 border-t border-white/[0.07] scroll-mt-16">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
              Artikel
            </h2>
          </div>

          <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {listArtikel.map((artikel) => (
              <button
                key={artikel.id}
                type="button"
                onClick={() => setSelectedArtikel(artikel)}
                className="w-full text-left py-5 px-3 -mx-3 rounded-xl hover:bg-white/[0.03] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <h3 className="text-base font-medium text-zinc-100 group-hover:text-[#949cf7] transition-colors">
                    {artikel.judul}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1 line-clamp-1">
                    {artikel.ringkasan}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono text-zinc-500 shrink-0">
                  <span className="text-[#808bf8]/90">{artikel.kategori}</span>
                  <span>·</span>
                  <span>{artikel.waktuBaca}</span>
                  <span className="text-[#808bf8] group-hover:translate-x-0.5 transition-transform">
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* KONTAK */}
        <section id="kontak" className="py-20 border-t border-white/[0.07] scroll-mt-16">
          <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
                Kontak
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed mt-3 max-w-sm">
                Punya kebutuhan website bisnis, sistem informasi, atau kolaborasi proyek?
                Kirim pesan lewat form di samping atau hubungi langsung.
              </p>

              <div className="mt-8 space-y-3 text-sm">
                <div>
                  <span className="text-zinc-500 block text-xs mb-0.5">WhatsApp</span>
                  <a
                    href="https://wa.me/6283893611581"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-200 hover:text-[#808bf8] transition-colors"
                  >
                    +62 838-9361-1581
                  </a>
                </div>
                <div>
                  <span className="text-zinc-500 block text-xs mb-0.5">Email</span>
                  <a
                    href="mailto:ppatih99@gmail.com"
                    className="text-zinc-200 hover:text-[#808bf8] transition-colors"
                  >
                    ppatih99@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <form
              action="https://formsubmit.co/ppatih99@gmail.com"
              method="POST"
              autoComplete="off"
              className="bg-[#111114] border border-white/[0.08] rounded-2xl p-6 sm:p-7 space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="nama"
                    placeholder="Nama Anda"
                    required
                    className="w-full bg-[#09090b] border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-[#5865F2] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="email@anda.com"
                    required
                    className="w-full bg-[#09090b] border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-[#5865F2] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Brief / Kebutuhan Website
                </label>
                <textarea
                  name="pesan"
                  rows="4"
                  placeholder="Ceritakan singkat kebutuhan website Anda..."
                  required
                  className="w-full bg-[#09090b] border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none resize-none focus:border-[#5865F2] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#5865F2] text-white text-sm font-medium hover:bg-[#4752C4] transition-colors"
              >
                Kirim Pesan
              </button>
            </form>
          </div>
        </section>
      </div>

      {/* MODAL PREVIEW GAMBAR */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <img
            src={selectedImage}
            className="max-w-[92%] max-h-[88vh] rounded-xl border border-white/10"
            alt="Preview proyek"
          />
        </div>
      )}

      {/* MODAL ARTIKEL */}
      <Artikel selectedArtikel={selectedArtikel} onArtikelClick={setSelectedArtikel} />
    </div>
  );
}

export default App;
