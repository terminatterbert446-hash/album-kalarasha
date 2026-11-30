export type Point = [number, number];

export interface Contour {
  points: Point[];
  closed: boolean;
  /** Старый контур снят, квартиру обводят заново. */
  hidden?: boolean;
}

export type SheetContours = Record<number, Contour>;

const STORAGE_KEY = "kalarasha-contours-6";

export function round1(n: number) {
  return Math.round(n * 10) / 10;
}

export function loadContours(): Record<string, SheetContours> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw) as Record<string, SheetContours>;
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

export function saveContours(data: Record<string, SheetContours>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function apartmentId(section: 1 | 2, floor: number, position: number) {
  const index = (floor - 1) * 8 + (position - 1);
  return section === 1 ? index + 1 : 72 + index + 1;
}

export function emptyContour(): Contour {
  return { points: [], closed: false };
}

export function isReady(contour: Contour | undefined): contour is Contour & { closed: true } {
  return !!contour && contour.closed && contour.points.length >= 3;
}

export function centroid(points: Point[]): Point {
  const x = points.reduce((sum, point) => sum + point[0], 0) / points.length;
  const y = points.reduce((sum, point) => sum + point[1], 0) / points.length;
  return [round1(x), round1(y)];
}

export function bounds(points: Point[]) {
  const xs = points.map((point) => point[0]);
  const ys = points.map((point) => point[1]);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return {
    x: round1(x),
    y: round1(y),
    w: round1(Math.max(...xs) - x),
    h: round1(Math.max(...ys) - y),
  };
}

export function svgPoints(points: Point[]) {
  return points.map((point) => `${point[0]},${point[1]}`).join(" ");
}

export function contourSnippet(
  sheetId: string,
  section: 1 | 2,
  floor: number,
  width: number,
  height: number,
  sheet: SheetContours | undefined,
) {
  const ready = Object.entries(sheet ?? {})
    .map(([position, contour]) => ({ position: Number(position), contour }))
    .filter((item) => isReady(item.contour))
    .sort((a, b) => a.position - b.position);

  const lines = ready.map((item) => {
    const id = apartmentId(section, floor, item.position);
    const box = bounds(item.contour.points);
    const pts = item.contour.points.map((point) => `[${point[0]}, ${point[1]}]`).join(", ");
    return `  // квартира ${id}\n  { position: ${item.position}, x: ${box.x}, y: ${box.y}, w: ${box.w}, h: ${box.h}, points: [${pts}] },`;
  });

  return [
    `// ${sheetId}: подъезд ${section}, этаж ${floor}. viewBox="0 0 ${width} ${height}"`,
    `// Координаты — единицы чертежа. Вставляются в spots этого листа.`,
    `[`,
    lines.join("\n"),
    `]`,
  ].join("\n");
}

export function pointInPolygon(points: Point[], x: number, y: number) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    const crosses = yi > y !== yj > y;
    if (crosses && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
