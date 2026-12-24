import { useState } from "react";

function TechStack({ tools }) {
  const [hoveredTool, setHoveredTool] = useState(null);

  const mid = Math.ceil(tools.length / 2);
  const rowOne = tools.slice(0, mid);
  const rowTwo = tools.slice(mid);

  const renderPill = (tool, keyPrefix, idx) => (
    <div
      key={`${keyPrefix}-${tool.id}-${idx}`}
      onMouseEnter={() => setHoveredTool(tool)}
      onMouseLeave={() => setHoveredTool(null)}
      className="mx-1.5 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#111114] border border-white/[0.08] hover:border-[#5865F2]/70 hover:bg-[#5865F2]/[0.12] transition-colors duration-200 shrink-0 select-none"
    >
      <img
        src={tool.gambar}
        alt={tool.nama}
        className="w-5 h-5 object-contain"
      />
      <span className="text-sm font-medium text-zinc-200 whitespace-nowrap">
        {tool.nama}
      </span>
    </div>
  );

  return (
    <div className="min-w-0">
      <div className="flex items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
          Tech Stack
        </h2>

        {hoveredTool && (
          <div
            key={hoveredTool.id}
            className="animate-fade-slide inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5865F2]/10 border border-[#5865F2]/30 text-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#7b86ff]" />
            <span className="font-medium text-zinc-100">{hoveredTool.nama}</span>
            <span className="text-zinc-500">·</span>
            <span className="font-mono text-[#9ea7ff]">{hoveredTool.ket}</span>
          </div>
        )}
      </div>

      <div className="space-y-3 overflow-hidden marquee-mask py-1">
        {/* Baris 1: Kiri ke Kanan */}
        <div className="marquee-row overflow-hidden">
          <div className="marquee-track-right">
            {[...rowOne, ...rowOne].map((tool, idx) =>
              renderPill(tool, "r1", idx)
            )}
          </div>
        </div>

        {/* Baris 2: Kanan ke Kiri */}
        <div className="marquee-row overflow-hidden">
          <div className="marquee-track-left">
            {[...rowTwo, ...rowTwo].map((tool, idx) =>
              renderPill(tool, "r2", idx)
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TechStack;
