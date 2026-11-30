import { useId } from "react";
import type { Apartment } from "../types";
import { floors, sheetKey } from "../data/floorHotspots";
import { svgPoints } from "../lib/contours";

const PAD = 14;

export function UnitPlan({ apt }: { apt: Apartment }) {
  const sheet = floors[sheetKey(apt.section, apt.floor)];
  const spot = sheet?.spots.find((item) => item.position === apt.position);
  const points = spot?.points;
  const clipId = useId().replace(/:/g, "");

  if (!sheet || !points || points.length < 3) {
    const position = String(apt.position).padStart(2, "0");
    return (
      <figure className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
        <img
          src={`${import.meta.env.BASE_URL}plans/units/e${apt.section}-${position}.png`}
          alt={`Планировка квартиры ${apt.id}`}
          className="h-auto w-full bg-white"
        />
      </figure>
    );
  }

  const xs = points.map((point) => point[0]);
  const ys = points.map((point) => point[1]);
  const minX = Math.min(...xs) - PAD;
  const minY = Math.min(...ys) - PAD;
  const width = Math.max(...xs) - Math.min(...xs) + PAD * 2;
  const height = Math.max(...ys) - Math.min(...ys) + PAD * 2;
  const plan = `${import.meta.env.BASE_URL}plans/floors/e${apt.section}-f${apt.floor}.png`;

  return (
    <figure className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
      <svg viewBox={`${minX} ${minY} ${width} ${height}`} className="block h-auto w-full bg-white" role="img" aria-label={`Планировка квартиры ${apt.id}`}>
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <polygon points={svgPoints(points)} />
          </clipPath>
        </defs>
        <image
          href={plan}
          x={0}
          y={0}
          width={sheet.width}
          height={sheet.height}
          preserveAspectRatio="none"
          clipPath={`url(#${clipId})`}
        />
        <polygon points={svgPoints(points)} fill="none" stroke="#0E6B56" strokeWidth={2} />
      </svg>
      <figcaption className="px-3 py-2 text-xs text-ink/55">
        План {apt.floor} этажа, подъезд {apt.section}. Вырез повторяет контур этой квартиры.
      </figcaption>
    </figure>
  );
}
