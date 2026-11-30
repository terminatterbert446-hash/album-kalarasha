import type { Apartment } from "../types";

function planSrc(apt: Apartment) {
  const position = String(apt.position).padStart(2, "0");
  return `${import.meta.env.BASE_URL}plans/units/e${apt.section}-${position}.png`;
}

export function UnitPlan({ apt }: { apt: Apartment }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
      <img src={planSrc(apt)} alt={`Планировка квартиры ${apt.id}`} className="h-auto w-full bg-white" />
      <figcaption className="px-3 py-2 text-xs text-ink/55">
        Фрагмент поэтажного чертежа. На одном и том же месте всех этажей планировка совпадает.
      </figcaption>
    </figure>
  );
}
