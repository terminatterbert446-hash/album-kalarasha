import type { Apartment, RoomCount, Status } from "../types";

/**
 * Площади сняты с альбома маркетологов: жилая, без летних, для продажи.
 * Лоджия везде с коэффициентом 0,5. На 1-м этаже одно место чуть меньше: 31,70 вместо 31,81.
 */

interface Proto {
  rooms: RoomCount;
  totalArea: number;
  livingArea: number;
  netArea: number;
  summerArea: number;
}

const ENTRANCE_1: Proto[] = [
  { rooms: "1", totalArea: 34.25, livingArea: 14.55, netArea: 32.21, summerArea: 4.07 },
  { rooms: "2", totalArea: 53.51, livingArea: 28.33, netArea: 51.62, summerArea: 3.77 },
  { rooms: "1", totalArea: 37.3, livingArea: 17.92, netArea: 35.35, summerArea: 3.9 },
  { rooms: "1", totalArea: 36.76, livingArea: 16.96, netArea: 32.99, summerArea: 7.54 },
  { rooms: "1", totalArea: 37.08, livingArea: 17.92, netArea: 35.13, summerArea: 3.9 },
  { rooms: "2", totalArea: 53.51, livingArea: 28.33, netArea: 51.62, summerArea: 3.77 },
  { rooms: "1", totalArea: 31.81, livingArea: 14.7, netArea: 27.84, summerArea: 7.93 },
  { rooms: "1", totalArea: 34.25, livingArea: 14.55, netArea: 32.21, summerArea: 4.07 },
];

const ENTRANCE_2: Proto[] = [
  { rooms: "1", totalArea: 34.25, livingArea: 14.55, netArea: 32.21, summerArea: 4.07 },
  { rooms: "1", totalArea: 31.81, livingArea: 14.7, netArea: 27.84, summerArea: 7.93 },
  { rooms: "2", totalArea: 53.51, livingArea: 28.33, netArea: 51.62, summerArea: 3.77 },
  { rooms: "1", totalArea: 37.08, livingArea: 17.92, netArea: 35.13, summerArea: 3.9 },
  { rooms: "1", totalArea: 36.76, livingArea: 16.96, netArea: 32.99, summerArea: 7.54 },
  { rooms: "1", totalArea: 37.3, livingArea: 17.92, netArea: 35.35, summerArea: 3.9 },
  { rooms: "2", totalArea: 53.51, livingArea: 28.33, netArea: 51.62, summerArea: 3.77 },
  { rooms: "1", totalArea: 34.25, livingArea: 14.55, netArea: 32.21, summerArea: 4.07 },
];

export const FLOORS = [9, 8, 7, 6, 5, 4, 3, 2, 1];
export const AREA_MIN = 31.7;
export const AREA_MAX = 53.51;
export const BASE_PRICE = 115_000;

export function round2(n: number) {
  return Math.round(n * 100) / 100;
}

export function protosFor(section: 1 | 2) {
  return section === 1 ? ENTRANCE_1 : ENTRANCE_2;
}

function priceFor(floor: number, rooms: RoomCount) {
  const floorK = 1 + (floor - 1) * 0.01;
  const typeK = rooms === "2" ? 0.96 : 1;
  return Math.round((BASE_PRICE * floorK * typeK) / 500) * 500;
}

export function defaultStatus(id: number): Status {
  const n = id % 17;
  if (n === 0 || n === 7 || n === 13) return "sold";
  if (n === 3 || n === 11) return "booked";
  return "free";
}

function buildOne(section: 1 | 2, floor: number, position: number): Apartment {
  const proto = protosFor(section)[position - 1];
  const ground = floor === 1 && proto.totalArea === 31.81;
  const totalArea = ground ? 31.7 : proto.totalArea;
  const netArea = ground ? 27.73 : proto.netArea;
  const other = round2(netArea - proto.livingArea);
  const index = (floor - 1) * 8 + (position - 1);
  const id = section === 1 ? index + 1 : 72 + index + 1;
  return {
    id,
    section,
    floor,
    position,
    rooms: proto.rooms,
    totalArea,
    livingArea: proto.livingArea,
    netArea,
    summerArea: proto.summerArea,
    summerKind: "loggia",
    summerCoef: 0.5,
    parts: [
      { name: "Жилая", area: proto.livingArea },
      { name: "Остальные помещения квартиры", area: other },
    ],
    pricePerM2: priceFor(floor, proto.rooms),
  };
}

export function buildApartments(): Apartment[] {
  const list: Apartment[] = [];
  for (const section of [1, 2] as const) {
    for (let floor = 1; floor <= 9; floor += 1) {
      for (let position = 1; position <= 8; position += 1) {
        list.push(buildOne(section, floor, position));
      }
    }
  }
  return list;
}

export const apartments = buildApartments();
const byId = new Map(apartments.map((item) => [item.id, item]));

export function getApartment(id: number) {
  return byId.get(id);
}

function assertData() {
  if (apartments.length !== 144) throw new Error("Ожидалось 144 квартиры");
  if (apartments[0].id !== 1 || apartments[71].id !== 72) throw new Error("Подъезд 1");
  if (apartments[72].id !== 73 || apartments[143].id !== 144) throw new Error("Подъезд 2");
  const ground = getApartment(7);
  const upper = getApartment(15);
  if (ground?.totalArea !== 31.7 || upper?.totalArea !== 31.81) throw new Error("Площадь 1 этажа");
  for (const apt of apartments) {
    const back = round2(apt.netArea + round2(apt.summerArea * apt.summerCoef));
    if (Math.abs(back - apt.totalArea) > 0.02) throw new Error(`Площадь не сходится у кв. ${apt.id}`);
  }
}

assertData();
