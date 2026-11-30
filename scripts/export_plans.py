"""Выгрузка поэтажных планов и планировок квартир из альбома маркетологов."""
import fitz
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PDF = Path(
    r"D:\Rabochaya\ПРОЕКТИРОВАНИЕ\Подольский\III этап Калараша 7г\СОВМЕСТНЫЙ ПРОЕКТ КАЛАРАША\б. МКД_III этап\БУКЛЕТ МАРКЕТОЛОГАМ\07_Альбом Калараша\Альбом маркетологов.pdf"
)
RENDER = Path(
    r"D:\Rabochaya\ПРОЕКТИРОВАНИЕ\Подольский\III этап Калараша 7г\СОВМЕСТНЫЙ ПРОЕКТ КАЛАРАША\б. МКД_III этап\БУКЛЕТ МАРКЕТОЛОГАМ\07_Альбом Калараша\Gemini_Generated_Image_hzodb0hzodb0hzod.jfif"
)
FLOORS = ROOT / "public" / "plans" / "floors"
UNITS = ROOT / "public" / "plans" / "units"
PREVIEW = ROOT / "scripts" / "preview"
SCALE = 2.0

# Порядок мест слева направо. Север — верхний ряд, юг — нижний.
ORDER = {
    1: {"north": [7, 8, 1], "south": [6, 5, 4, 3, 2]},
    2: {"north": [8, 1, 2], "south": [7, 6, 5, 4, 3]},
}


def area_stacks(page):
    spans = []
    for block in page.get_text("dict")["blocks"]:
        if block.get("type") != 0:
            continue
        for line in block["lines"]:
            for span in line["spans"]:
                text = span["text"].strip()
                if span["color"] != 16711680 or "," not in text:
                    continue
                x0, y0, x1, y1 = span["bbox"]
                spans.append(((x0 + x1) / 2, (y0 + y1) / 2))
    spans.sort(key=lambda item: (round(item[0] / 12), item[1]))
    groups: list[list[tuple[float, float]]] = []
    for x, y in spans:
        if groups and abs(x - groups[-1][-1][0]) < 16 and 0 < y - groups[-1][-1][1] < 22:
            groups[-1].append((x, y))
        else:
            groups.append([(x, y)])
    rows = {"north": [], "south": []}
    for group in groups:
        if len(group) < 3:
            continue
        cx = sum(item[0] for item in group) / len(group)
        cy = sum(item[1] for item in group) / len(group)
        if cy < 160 or cy > 450:
            continue
        rows["north" if cy < 300 else "south"].append((cx, cy))
    for key in rows:
        rows[key].sort(key=lambda item: item[0])
    return rows


# Смещение рамки от центра красной таблицы площадей. Снято с разметки подъезда 1.
SHAPES = {
    1: (-154.6, -137.7, 177.7, 183.0),
    2: (-60.6, -242.6, 176.5, 372.6),
    3: (-160.2, -50.8, 184.3, 218.3),
    4: (-41.8, -50.8, 177.7, 216.1),
    5: (-45.6, -55.2, 179.9, 220.5),
    6: (-150.8, -253.6, 193.1, 385.9),
    7: (-147.4, -139.9, 172.1, 181.9),
    8: (-38.7, -134.4, 178.8, 179.7),
}
# Подъезд 2 — зеркало: какая форма подъезда 1 садится на это место.
MIRROR_FROM = {7: 2, 8: 1, 6: 3, 5: 4, 1: 8, 4: 5, 2: 7, 3: 6}


def boxes_for(section: int, rows):
    centers = {}
    for row, positions in ORDER[section].items():
        found = rows[row]
        if len(found) != len(positions):
            raise SystemExit(f"подъезд {section} ряд {row}: {len(found)} вместо {len(positions)} {found}")
        for position, point in zip(positions, found):
            centers[position] = point
    spots = []
    for position, (cx, cy) in centers.items():
        if section == 1:
            dx, dy, w, h = SHAPES[position]
        else:
            dx, dy, w, h = SHAPES[MIRROR_FROM[position]]
            dx = -(dx + w)
        spots.append((position, cx + dx, cy + dy, w, h))
    return spots


def main():
    FLOORS.mkdir(parents=True, exist_ok=True)
    UNITS.mkdir(parents=True, exist_ok=True)
    PREVIEW.mkdir(parents=True, exist_ok=True)
    doc = fitz.open(PDF)
    lines = [
        "export interface Hotspot {",
        "  position: number;",
        "  x: number;",
        "  y: number;",
        "  w: number;",
        "  h: number;",
        "}",
        "",
        "export interface FloorSheet {",
        "  width: number;",
        "  height: number;",
        "  spots: Hotspot[];",
        "}",
        "",
        "export const floors: Record<string, FloorSheet> = {",
    ]
    for index, page in enumerate(doc):
        section = 1 if index < 9 else 2
        floor = (index % 9) + 1
        key = f"e{section}-f{floor}"
        pix = page.get_pixmap(matrix=fitz.Matrix(SCALE, SCALE), alpha=False)
        pix.save(FLOORS / f"{key}.png")
        spots = boxes_for(section, area_stacks(page))
        spots.sort()
        body = ",\n".join(
            f"      {{ position: {p}, x: {x:.1f}, y: {y:.1f}, w: {w:.1f}, h: {h:.1f} }}"
            for p, x, y, w, h in spots
        )
        lines.append(
            f'  "{key}": {{\n    width: {page.rect.width:.2f},\n    height: {page.rect.height:.2f},\n    spots: [\n{body}\n    ],\n  }},'
        )
        print(key, "spots", len(spots), "page", round(page.rect.width, 1), round(page.rect.height, 1))

        if floor == 3:
            centers = {}
            for row, positions in ORDER[section].items():
                for position, point in zip(positions, area_stacks(page)[row]):
                    centers[position] = point
            for position, (cx, cy) in centers.items():
                clip = fitz.Rect(cx - 78, cy - 70, cx + 78, cy + 90)
                unit = page.get_pixmap(matrix=fitz.Matrix(3.2, 3.2), clip=clip, alpha=False)
                unit.save(UNITS / f"e{section}-{position:02d}.png")
    lines.append("};")
    lines.append("")
    lines.append("export function sheetKey(section: 1 | 2, floor: number) {")
    lines.append('  return `e${section}-f${floor}`;')
    lines.append("}")
    lines.append("")
    out = ROOT / "src" / "data" / "floorHotspots.ts"
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")

    # Превью подсветок на 1-м этаже каждого подъезда.
    for index in (0, 9):
        page = doc[index]
        section = 1 if index < 9 else 2
        floor = (index % 9) + 1
        key = f"e{section}-f{floor}"
        overlay = fitz.open()
        op = overlay.new_page(width=page.rect.width, height=page.rect.height)
        op.show_pdf_page(page.rect, doc, index)
        for position, x, y, w, h in boxes_for(section, area_stacks(page)):
            op.draw_rect(
                fitz.Rect(x, y, x + w, y + h),
                color=(0.05, 0.42, 0.34),
                width=1.5,
                fill=(0.05, 0.42, 0.34),
                fill_opacity=0.18,
            )
            op.insert_text((x + 8, y + 22), str(position), fontsize=14, color=(0.05, 0.2, 0.16))
        preview = op.get_pixmap(matrix=fitz.Matrix(1.3, 1.3), alpha=False)
        preview.save(PREVIEW / f"{key}.png")
        overlay.close()
    doc.close()

    house = ROOT / "public" / "render" / "house.jpg"
    house.parent.mkdir(parents=True, exist_ok=True)
    pix = fitz.Pixmap(str(RENDER))
    pix.save(house)
    print("render", pix.width, pix.height, house)

if __name__ == "__main__":
    main()
