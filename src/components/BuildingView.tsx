import { useState } from "react";
import { useAlbum } from "../context/AlbumContext";

const wings = [
  { section: 2 as const, label: "Подъезд 2", hint: "квартиры 73–144", x: 620, y: 430, w: 620, h: 620 },
  { section: 1 as const, label: "Подъезд 1", hint: "квартиры 1–72", x: 1540, y: 400, w: 640, h: 650 },
];

export function BuildingView() {
  const { setSection, setView, section } = useAlbum();
  const [hover, setHover] = useState<1 | 2 | null>(null);
  const src = `${import.meta.env.BASE_URL}render/house.jpg`;

  function choose(next: 1 | 2) {
    setSection(next);
    setView("plan");
  }

  return (
    <figure className="overflow-hidden rounded-3xl bg-white ring-1 ring-line">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm text-ink/70">
        <span>Нажмите на подъезд на рендере, чтобы открыть его квартиры.</span>
        <span>Слева на рисунке — подъезд 2, справа — подъезд 1.</span>
      </figcaption>
      <div className="relative bg-[#d7e3ea]">
        <img src={src} alt="Жилой дом по ул. Калараша, два подъезда" className="block w-full" />
        <svg viewBox="0 0 2752 1536" className="absolute inset-0 h-full w-full">
          {wings.map((wing) => {
            const active = hover === wing.section || section === wing.section;
            return (
              <g
                key={wing.section}
                onMouseEnter={() => setHover(wing.section)}
                onMouseLeave={() => setHover(null)}
                onClick={() => choose(wing.section)}
                style={{ cursor: "pointer" }}
              >
                <rect
                  x={wing.x}
                  y={wing.y}
                  width={wing.w}
                  height={wing.h}
                  rx={28}
                  fill={active ? "rgba(14,107,86,0.28)" : "rgba(14,107,86,0.12)"}
                  stroke={active ? "#08382d" : "#0E6B56"}
                  strokeWidth={active ? 8 : 4}
                />
                <g transform={`translate(${wing.x + 28}, ${wing.y + 36})`}>
                  <rect width={250} height={78} rx={18} fill="#1A2332" />
                  <text x={125} y={32} textAnchor="middle" fill="#ffffff" fontSize={26} fontWeight={700}>
                    {wing.label}
                  </text>
                  <text x={125} y={58} textAnchor="middle" fill="#d7e3ea" fontSize={16}>
                    {wing.hint}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}
