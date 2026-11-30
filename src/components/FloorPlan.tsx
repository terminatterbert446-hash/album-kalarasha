import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { getApartment } from "../data/apartments";
import { floors, sheetKey, type Hotspot } from "../data/floorHotspots";
import { useAlbum } from "../context/AlbumContext";
import {
  apartmentId,
  centroid,
  contourSnippet,
  emptyContour,
  isReady,
  loadContours,
  pointInPolygon,
  round1,
  saveContours,
  svgPoints,
  type Contour,
  type Point,
  type SheetContours,
} from "../lib/contours";
import { area, roomLabel } from "../lib/format";
import type { Status } from "../types";

const stroke: Record<Status, string> = {
  free: "#0E6B56",
  booked: "#B45309",
  sold: "#8A847A",
};

const fill: Record<Status, string> = {
  free: "rgba(14,107,86,0.18)",
  booked: "rgba(180,83,9,0.24)",
  sold: "rgba(90,84,74,0.28)",
};

const MARK_COLORS = ["#0E6B56", "#1D4ED8", "#B45309", "#7C3AED", "#BE123C", "#0F766E", "#A16207", "#1E3A8A"];

const POSITIONS = [1, 2, 3, 4, 5, 6, 7, 8];

function colorOf(position: number) {
  return MARK_COLORS[(position - 1) % MARK_COLORS.length];
}

function clientToSvg(svg: SVGSVGElement, clientX: number, clientY: number): Point | null {
  const ctm = svg.getScreenCTM();
  if (!ctm) return null;
  const pt = svg.createSVGPoint();
  pt.x = clientX;
  pt.y = clientY;
  const mapped = pt.matrixTransform(ctm.inverse());
  return [round1(mapped.x), round1(mapped.y)];
}

function svgToClient(svg: SVGSVGElement, x: number, y: number) {
  const ctm = svg.getScreenCTM();
  if (!ctm) return null;
  const pt = svg.createSVGPoint();
  pt.x = x;
  pt.y = y;
  const mapped = pt.matrixTransform(ctm);
  return { x: mapped.x, y: mapped.y };
}

function screenDistance(svg: SVGSVGElement, point: Point, clientX: number, clientY: number) {
  const screen = svgToClient(svg, point[0], point[1]);
  if (!screen) return Number.POSITIVE_INFINITY;
  return Math.hypot(screen.x - clientX, screen.y - clientY);
}

function nearestEdge(svg: SVGSVGElement, points: Point[], clientX: number, clientY: number) {
  let best = { index: -1, distance: 12 };
  for (let i = 0; i < points.length; i++) {
    const a = svgToClient(svg, points[i][0], points[i][1]);
    const b = svgToClient(svg, points[(i + 1) % points.length][0], points[(i + 1) % points.length][1]);
    if (!a || !b) continue;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len2 = dx * dx + dy * dy;
    const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((clientX - a.x) * dx + (clientY - a.y) * dy) / len2));
    const distance = Math.hypot(a.x + t * dx - clientX, a.y + t * dy - clientY);
    if (distance < best.distance) best = { index: i, distance };
  }
  return best.index;
}

export function FloorPlan() {
  const { section, floor, setFloor, openApartment, statusOf, matches, selected, flash } = useAlbum();
  const [hover, setHover] = useState<number | null>(null);
  const [marking, setMarking] = useState(false);
  const [active, setActive] = useState(1);
  const [store, setStore] = useState<Record<string, SheetContours>>(loadContours);
  const [cursor, setCursor] = useState<Point | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const drag = useRef<{ position: number; index: number } | null>(null);
  const moved = useRef(false);

  const sheetId = sheetKey(section, floor);
  const sheet = floors[sheetId];
  const plan = `${import.meta.env.BASE_URL}plans/floors/${sheetId}.png`;
  const contours = store[sheetId] ?? {};
  const activeContour = contours[active] ?? emptyContour();
  const readyCount = POSITIONS.filter((position) => isReady(contours[position])).length;
  const snippet = useMemo(
    () => contourSnippet(sheetId, section, floor, sheet.width, sheet.height, contours),
    [sheetId, section, floor, sheet.width, sheet.height, contours],
  );

  useEffect(() => {
    saveContours(store);
  }, [store]);

  const patch = useCallback(
    (position: number, recipe: (contour: Contour) => Contour) => {
      setStore((prev) => {
        const currentSheet = prev[sheetId] ?? {};
        const current = currentSheet[position] ?? emptyContour();
        return { ...prev, [sheetId]: { ...currentSheet, [position]: recipe(current) } };
      });
    },
    [sheetId],
  );

  const stepBack = useCallback(() => {
    patch(active, (contour) => {
      if (contour.closed) return { ...contour, closed: false };
      return { ...contour, points: contour.points.slice(0, -1) };
    });
  }, [active, patch]);

  const closeActive = useCallback(() => {
    const current = contours[active] ?? emptyContour();
    if (current.points.length < 3) return;
    patch(active, () => ({ ...current, closed: true }));
    const next = POSITIONS.find((position) => position !== active && !isReady(contours[position])) ?? active;
    setActive(next);
  }, [active, contours, patch]);

  useEffect(() => {
    if (!marking) return;
    function onKey(event: KeyboardEvent) {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "TEXTAREA" || tag === "INPUT") return;
      if (event.key === "Backspace" || (event.key === "z" && (event.ctrlKey || event.metaKey))) {
        event.preventDefault();
        stepBack();
      } else if (event.key === "Enter") {
        event.preventDefault();
        closeActive();
      } else if (event.key === "Escape") {
        setMarking(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [marking, stepBack, closeActive]);

  function onCanvasClick(event: MouseEvent<SVGRectElement>) {
    if (moved.current) {
      moved.current = false;
      return;
    }
    const svg = svgRef.current;
    if (!svg) return;
    const point = clientToSvg(svg, event.clientX, event.clientY);
    if (!point) return;

    const current = contours[active] ?? emptyContour();
    if (!current.closed) {
      if (current.points.length >= 3 && screenDistance(svg, current.points[0], event.clientX, event.clientY) <= 14) {
        closeActive();
        return;
      }
      patch(active, (contour) => ({ ...contour, points: [...contour.points, point] }));
      return;
    }

    const edge = nearestEdge(svg, current.points, event.clientX, event.clientY);
    if (edge >= 0) {
      patch(active, (contour) => {
        const points = [...contour.points];
        points.splice(edge + 1, 0, point);
        return { ...contour, points };
      });
      return;
    }

    const hit = POSITIONS.find((position) => {
      const contour = contours[position];
      return isReady(contour) && pointInPolygon(contour.points, point[0], point[1]);
    });
    if (hit) setActive(hit);
  }

  function onVertexDown(event: PointerEvent<SVGCircleElement>, position: number, index: number) {
    event.stopPropagation();
    event.preventDefault();
    moved.current = false;
    drag.current = { position, index };
    svgRef.current?.setPointerCapture(event.pointerId);
  }

  function onSvgMove(event: PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current;
    if (!svg) return;
    const point = clientToSvg(svg, event.clientX, event.clientY);
    if (point) setCursor(point);
    const current = drag.current;
    if (!current || !point) return;
    moved.current = true;
    patch(current.position, (contour) => ({
      ...contour,
      points: contour.points.map((item, index) => (index === current.index ? point : item)),
    }));
  }

  function onSvgUp() {
    drag.current = null;
  }

  async function copySnippet() {
    try {
      await navigator.clipboard.writeText(snippet);
      flash(readyCount ? `Скопирован массив: ${readyCount} из 8 квартир` : "Нет замкнутых контуров");
    } catch {
      flash("Выделите текст в поле и скопируйте его");
    }
  }

  function clearActive() {
    patch(active, () => ({ points: [], closed: false, hidden: true }));
    flash(`Контур квартиры ${apartmentId(section, floor, active)} снят. Обведите её заново.`);
  }

  function clearSheet() {
    setStore((prev) => ({
      ...prev,
      [sheetId]: Object.fromEntries(POSITIONS.map((position) => [position, { points: [], closed: false, hidden: true }])),
    }));
    flash("Контуры этого этажа сняты. Обведите квартиры заново.");
  }

  const polySpots = sheet.spots.filter((spot) => {
    const saved = contours[spot.position];
    if (saved?.hidden && !isReady(saved)) return false;
    return isReady(saved) || !!(spot.points && spot.points.length >= 3);
  });
  const rectSpots = sheet.spots.filter((spot) => {
    const saved = contours[spot.position];
    if (isReady(saved) || saved?.hidden) return false;
    return !(spot.points && spot.points.length >= 3);
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white px-4 py-3 ring-1 ring-line">
        <div>
          <p className="text-sm text-ink/55">Подъезд {section}</p>
          <h2 className="text-2xl font-semibold">Этаж {floor}</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="rounded-full bg-paper px-3 py-1.5 text-sm" onClick={() => setFloor(Math.max(1, floor - 1))}>
            Ниже
          </button>
          <input
            aria-label="Номер этажа"
            type="range"
            min={1}
            max={9}
            value={floor}
            onChange={(e) => setFloor(Number(e.target.value))}
            className="w-40 accent-emerald"
          />
          <button type="button" className="rounded-full bg-paper px-3 py-1.5 text-sm" onClick={() => setFloor(Math.min(9, floor + 1))}>
            Выше
          </button>
          <button
            type="button"
            className={`rounded-full px-3 py-1.5 text-sm ${marking ? "bg-ink text-white" : "bg-emerald-soft text-emerald-deep"}`}
            onClick={() => setMarking((value) => !value)}
          >
            {marking ? "Закончить разметку" : "Разметить контуры"}
          </button>
        </div>
      </div>

      {marking && (
        <section className="space-y-3 rounded-3xl bg-white p-4 ring-1 ring-line">
          <p className="text-sm leading-relaxed text-ink/80">
            Выберите квартиру и кликайте по углам её стен. Первая точка крупнее: повторный клик по ней замыкает контур.
            Точку можно перетащить. Клик по ребру готового контура добавляет угол. Замкнутый контур сразу становится зоной нажатия.
          </p>
          <div className="flex flex-wrap gap-2">
            {POSITIONS.map((position) => {
              const id = apartmentId(section, floor, position);
              const contour = contours[position];
              const ready = isReady(contour);
              const count = contour?.points.length ?? 0;
              return (
                <button
                  key={position}
                  type="button"
                  onClick={() => setActive(position)}
                  className={`rounded-full px-3 py-1.5 text-sm ${active === position ? "text-white" : "bg-paper text-ink"}`}
                  style={active === position ? { background: colorOf(position) } : undefined}
                >
                  № {id}
                  {ready ? " · готово" : count ? ` · ${count}` : ""}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="rounded-full bg-emerald px-3 py-1.5 text-sm text-white" onClick={closeActive}>
              Замкнуть
            </button>
            <button type="button" className="rounded-full bg-paper px-3 py-1.5 text-sm" onClick={stepBack}>
              Шаг назад
            </button>
            <button type="button" className="rounded-full bg-paper px-3 py-1.5 text-sm" onClick={clearActive}>
              Стереть эту
            </button>
            <button type="button" className="rounded-full bg-paper px-3 py-1.5 text-sm" onClick={clearSheet}>
              Стереть этаж
            </button>
            <button type="button" className="rounded-full bg-ink px-3 py-1.5 text-sm text-white" onClick={copySnippet}>
              Скопировать массив
            </button>
            <span className="self-center text-sm text-ink/60">Готово {readyCount} из 8</span>
          </div>
          <textarea
            readOnly
            value={snippet}
            aria-label="Массив SVG-координат"
            className="h-40 w-full resize-y rounded-2xl bg-paper p-3 font-mono text-xs leading-relaxed text-ink"
            onFocus={(event) => event.currentTarget.select()}
          />
        </section>
      )}

      <figure className="overflow-hidden rounded-3xl bg-white ring-1 ring-line">
        <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm text-ink/70">
          <span>
            {marking
              ? "Кликайте по углам стен. Enter замыкает, Backspace убирает точку, Esc выходит из разметки."
              : "Наведите на квартиру и нажмите, чтобы открыть карточку."}
          </span>
          {!marking && (
            <span className="flex flex-wrap gap-3 text-xs">
              <Legend color="#0E6B56" label="Свободна" />
              <Legend color="#B45309" label="Бронь" />
              <Legend color="#8A847A" label="Продана" />
            </span>
          )}
        </figcaption>
        <div className="relative bg-white">
          <img src={plan} alt={`План ${floor} этажа, подъезд ${section}`} className="block w-full" />
          <svg
            ref={svgRef}
            viewBox={`0 0 ${sheet.width} ${sheet.height}`}
            className={`absolute inset-0 h-full w-full ${marking ? "touch-none" : ""}`}
            onPointerMove={marking ? onSvgMove : undefined}
            onPointerUp={marking ? onSvgUp : undefined}
            onContextMenu={
              marking
                ? (event) => {
                    event.preventDefault();
                    stepBack();
                  }
                : undefined
            }
          >
            {marking && (
              <rect
                x={0}
                y={0}
                width={sheet.width}
                height={sheet.height}
                fill="transparent"
                style={{ cursor: "crosshair" }}
                onClick={onCanvasClick}
              />
            )}

            {!marking &&
              [...rectSpots].sort((a, b) => b.h - a.h).map((spot) => (
                <SpotShape
                  key={spot.position}
                  spot={spot}
                  points={spot.points}
                  section={section}
                  floor={floor}
                  hover={hover}
                  selectedId={selected?.id ?? null}
                  visibleFor={matches}
                  statusOf={statusOf}
                  onHover={setHover}
                  onOpen={openApartment}
                />
              ))}

            {[...polySpots].sort((a, b) => b.h - a.h).map((spot) => {
              const saved = contours[spot.position];
              const points = isReady(saved) ? saved.points : spot.points;
              return (
                <SpotShape
                  key={`poly-${spot.position}`}
                  spot={spot}
                  points={points}
                  section={section}
                  floor={floor}
                  hover={marking ? null : hover}
                  selectedId={marking ? null : selected?.id ?? null}
                  visibleFor={matches}
                  statusOf={statusOf}
                  marking={marking}
                  markColor={colorOf(spot.position)}
                  onHover={setHover}
                  onOpen={openApartment}
                />
              );
            })}

            {marking &&
              POSITIONS.map((position) => {
                const contour = contours[position];
                if (!contour || isReady(contour) || contour.points.length === 0) return null;
                const color = colorOf(position);
                const [cx, cy] = contour.points.length ? centroid(contour.points) : [0, 0];
                return (
                  <g key={`draft-${position}`} style={{ pointerEvents: "none" }}>
                    <polyline
                      points={svgPoints(contour.points)}
                      fill="none"
                      stroke={color}
                      strokeWidth={2}
                      strokeDasharray="7 5"
                    />
                    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize={16} fontWeight="700" fill="#1A2332">
                      {apartmentId(section, floor, position)}
                    </text>
                  </g>
                );
              })}

            {marking && !activeContour.closed && activeContour.points.length > 0 && cursor && (
              <line
                x1={activeContour.points[activeContour.points.length - 1][0]}
                y1={activeContour.points[activeContour.points.length - 1][1]}
                x2={cursor[0]}
                y2={cursor[1]}
                stroke={colorOf(active)}
                strokeWidth={1.4}
                strokeDasharray="4 4"
                style={{ pointerEvents: "none" }}
              />
            )}

            {marking &&
              activeContour.points.map((point, index) => (
                <circle
                  key={`${active}-${index}`}
                  cx={point[0]}
                  cy={point[1]}
                  r={index === 0 ? 7 : 5}
                  fill={index === 0 ? "#fff" : colorOf(active)}
                  stroke={colorOf(active)}
                  strokeWidth={2}
                  style={{ cursor: "grab" }}
                  onPointerDown={(event) => onVertexDown(event, active, index)}
                />
              ))}
          </svg>
          {!marking && hover != null && <Tip section={section} floor={floor} position={hover} contour={contours[hover]} />}
        </div>
      </figure>
    </div>
  );
}

function SpotShape({
  spot,
  points,
  section,
  floor,
  hover,
  selectedId,
  visibleFor,
  statusOf,
  marking,
  markColor,
  onHover,
  onOpen,
}: {
  spot: Hotspot;
  points?: Point[];
  section: 1 | 2;
  floor: number;
  hover: number | null;
  selectedId: number | null;
  visibleFor: (apt: NonNullable<ReturnType<typeof getApartment>>) => boolean;
  statusOf: (apt: NonNullable<ReturnType<typeof getApartment>>) => Status;
  marking?: boolean;
  markColor?: string;
  onHover: (position: number | null) => void;
  onOpen: (id: number) => void;
}) {
  const index = (floor - 1) * 8 + (spot.position - 1);
  const id = section === 1 ? index + 1 : 72 + index + 1;
  const apt = getApartment(id);
  if (!apt) return null;
  const status = statusOf(apt);
  const visible = visibleFor(apt);
  const active = selectedId === apt.id || hover === spot.position;
  const poly = points && points.length >= 3 ? points : null;
  const label = poly ? centroid(poly) : [spot.x + spot.w / 2, spot.y + spot.h / 2];
  const shapeFill = marking ? `${markColor ?? stroke[status]}33` : visible ? fill[status] : "rgba(255,255,255,0.55)";
  const shapeStroke = marking ? markColor ?? stroke[status] : active ? "#0A4A3C" : stroke[status];

  return (
    <g
      onMouseEnter={() => !marking && onHover(spot.position)}
      onMouseLeave={() => !marking && onHover(null)}
      onClick={() => !marking && visible && onOpen(id)}
      style={{ cursor: marking ? "inherit" : visible ? "pointer" : "default", pointerEvents: marking ? "none" : "auto" }}
    >
      {poly ? (
        <polygon points={svgPoints(poly)} fill={shapeFill} stroke={shapeStroke} strokeWidth={active && !marking ? 3 : 1.8} />
      ) : (
        <rect
          x={spot.x}
          y={spot.y}
          width={spot.w}
          height={spot.h}
          rx={8}
          fill={shapeFill}
          stroke={shapeStroke}
          strokeWidth={active ? 3 : 1.6}
        />
      )}
      <text
        x={label[0]}
        y={label[1]}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={16}
        fontWeight="700"
        fill="#1A2332"
        style={{ pointerEvents: "none" }}
      >
        {apt.id}
      </text>
    </g>
  );
}

function Tip({
  section,
  floor,
  position,
  contour,
}: {
  section: 1 | 2;
  floor: number;
  position: number;
  contour?: Contour;
}) {
  const index = (floor - 1) * 8 + (position - 1);
  const id = section === 1 ? index + 1 : 72 + index + 1;
  const apt = getApartment(id);
  const spot = floors[sheetKey(section, floor)].spots.find((item) => item.position === position);
  const sheet = floors[sheetKey(section, floor)];
  if (!apt || !spot) return null;
  const anchor = isReady(contour) ? centroid(contour.points) : spot.points && spot.points.length >= 3 ? centroid(spot.points) : null;
  const left = ((anchor ? anchor[0] : spot.x + spot.w / 2) / sheet.width) * 100;
  const top = ((anchor ? anchor[1] : spot.y) / sheet.height) * 100;
  return (
    <div
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-2xl bg-ink px-3 py-2 text-sm text-white shadow-card"
      style={{ left: `${left}%`, top: `calc(${top}% - 8px)` }}
    >
      <p className="font-semibold">№ {apt.id}</p>
      <p className="text-white/80">
        {roomLabel(apt.rooms)} · {area(apt.totalArea)} м²
      </p>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
