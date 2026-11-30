export interface Hotspot {
  position: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface FloorSheet {
  width: number;
  height: number;
  spots: Hotspot[];
}

export const floors: Record<string, FloorSheet> = {
  "e1-f1": {
    width: 966.61,
    height: 647.17,
    spots: [
      { position: 1, x: 783.9, y: 155.5, w: 92.0, h: 132.0 },
      { position: 2, x: 781.5, y: 304.5, w: 92.0, h: 132.0 },
      { position: 3, x: 696.8, y: 304.5, w: 92.0, h: 132.0 },
      { position: 4, x: 408.5, y: 304.5, w: 92.0, h: 132.0 },
      { position: 5, x: 235.7, y: 304.5, w: 92.0, h: 132.0 },
      { position: 6, x: 150.0, y: 304.5, w: 92.0, h: 132.0 },
      { position: 7, x: 253.7, y: 155.5, w: 92.0, h: 132.0 },
      { position: 8, x: 320.4, y: 155.5, w: 92.0, h: 132.0 }
    ],
  },
  "e1-f2": {
    width: 964.37,
    height: 634.80,
    spots: [
      { position: 1, x: 782.7, y: 149.9, w: 92.0, h: 132.0 },
      { position: 2, x: 780.4, y: 298.9, w: 92.0, h: 132.0 },
      { position: 3, x: 695.7, y: 298.9, w: 92.0, h: 132.0 },
      { position: 4, x: 407.4, y: 298.9, w: 92.0, h: 132.0 },
      { position: 5, x: 234.5, y: 298.9, w: 92.0, h: 132.0 },
      { position: 6, x: 148.9, y: 298.9, w: 92.0, h: 132.0 },
      { position: 7, x: 252.6, y: 149.9, w: 92.0, h: 132.0 },
      { position: 8, x: 319.2, y: 149.9, w: 92.0, h: 132.0 }
    ],
  },
  "e1-f3": {
    width: 967.74,
    height: 644.92,
    spots: [
      { position: 1, x: 783.9, y: 155.5, w: 92.0, h: 132.0 },
      { position: 2, x: 781.5, y: 304.5, w: 92.0, h: 132.0 },
      { position: 3, x: 696.8, y: 304.5, w: 92.0, h: 132.0 },
      { position: 4, x: 408.5, y: 304.5, w: 92.0, h: 132.0 },
      { position: 5, x: 235.7, y: 304.5, w: 92.0, h: 132.0 },
      { position: 6, x: 150.0, y: 304.5, w: 92.0, h: 132.0 },
      { position: 7, x: 253.7, y: 155.5, w: 92.0, h: 132.0 },
      { position: 8, x: 320.4, y: 155.5, w: 92.0, h: 132.0 }
    ],
  },
  "e1-f4": {
    width: 960.99,
    height: 634.79,
    spots: [
      { position: 1, x: 782.7, y: 151.0, w: 92.0, h: 132.0 },
      { position: 2, x: 780.4, y: 300.0, w: 92.0, h: 132.0 },
      { position: 3, x: 695.7, y: 300.0, w: 92.0, h: 132.0 },
      { position: 4, x: 407.4, y: 300.0, w: 92.0, h: 132.0 },
      { position: 5, x: 234.5, y: 300.0, w: 92.0, h: 132.0 },
      { position: 6, x: 148.9, y: 300.0, w: 92.0, h: 132.0 },
      { position: 7, x: 252.6, y: 151.0, w: 92.0, h: 132.0 },
      { position: 8, x: 319.2, y: 151.0, w: 92.0, h: 132.0 }
    ],
  },
  "e1-f5": {
    width: 965.49,
    height: 638.17,
    spots: [
      { position: 1, x: 781.6, y: 152.1, w: 92.0, h: 132.0 },
      { position: 2, x: 779.2, y: 301.2, w: 92.0, h: 132.0 },
      { position: 3, x: 694.5, y: 301.2, w: 92.0, h: 132.0 },
      { position: 4, x: 406.3, y: 301.2, w: 92.0, h: 132.0 },
      { position: 5, x: 233.4, y: 301.2, w: 92.0, h: 132.0 },
      { position: 6, x: 147.7, y: 301.2, w: 92.0, h: 132.0 },
      { position: 7, x: 251.4, y: 152.1, w: 92.0, h: 132.0 },
      { position: 8, x: 318.1, y: 152.1, w: 92.0, h: 132.0 }
    ],
  },
  "e1-f6": {
    width: 981.24,
    height: 638.17,
    spots: [
      { position: 1, x: 783.9, y: 152.1, w: 92.0, h: 132.0 },
      { position: 2, x: 781.5, y: 301.2, w: 92.0, h: 132.0 },
      { position: 3, x: 696.8, y: 301.2, w: 92.0, h: 132.0 },
      { position: 4, x: 408.5, y: 301.2, w: 92.0, h: 132.0 },
      { position: 5, x: 235.7, y: 301.2, w: 92.0, h: 132.0 },
      { position: 6, x: 150.0, y: 301.2, w: 92.0, h: 132.0 },
      { position: 7, x: 253.7, y: 152.1, w: 92.0, h: 132.0 },
      { position: 8, x: 320.4, y: 152.1, w: 92.0, h: 132.0 }
    ],
  },
  "e1-f7": {
    width: 974.49,
    height: 635.92,
    spots: [
      { position: 1, x: 783.9, y: 147.6, w: 92.0, h: 132.0 },
      { position: 2, x: 781.5, y: 296.7, w: 92.0, h: 132.0 },
      { position: 3, x: 696.8, y: 296.7, w: 92.0, h: 132.0 },
      { position: 4, x: 408.5, y: 296.7, w: 92.0, h: 132.0 },
      { position: 5, x: 235.7, y: 296.7, w: 92.0, h: 132.0 },
      { position: 6, x: 150.0, y: 296.7, w: 92.0, h: 132.0 },
      { position: 7, x: 253.7, y: 147.6, w: 92.0, h: 132.0 },
      { position: 8, x: 320.4, y: 147.6, w: 92.0, h: 132.0 }
    ],
  },
  "e1-f8": {
    width: 975.62,
    height: 630.29,
    spots: [
      { position: 1, x: 783.9, y: 144.2, w: 92.0, h: 132.0 },
      { position: 2, x: 781.5, y: 293.3, w: 92.0, h: 132.0 },
      { position: 3, x: 696.8, y: 293.3, w: 92.0, h: 132.0 },
      { position: 4, x: 408.5, y: 293.3, w: 92.0, h: 132.0 },
      { position: 5, x: 235.7, y: 293.3, w: 92.0, h: 132.0 },
      { position: 6, x: 150.0, y: 293.3, w: 92.0, h: 132.0 },
      { position: 7, x: 253.7, y: 144.2, w: 92.0, h: 132.0 },
      { position: 8, x: 320.4, y: 144.2, w: 92.0, h: 132.0 }
    ],
  },
  "e1-f9": {
    width: 975.62,
    height: 637.05,
    spots: [
      { position: 1, x: 781.6, y: 151.0, w: 92.0, h: 132.0 },
      { position: 2, x: 779.2, y: 300.0, w: 92.0, h: 132.0 },
      { position: 3, x: 694.5, y: 300.0, w: 92.0, h: 132.0 },
      { position: 4, x: 406.3, y: 300.0, w: 92.0, h: 132.0 },
      { position: 5, x: 233.4, y: 300.0, w: 92.0, h: 132.0 },
      { position: 6, x: 147.7, y: 300.0, w: 92.0, h: 132.0 },
      { position: 7, x: 251.4, y: 151.0, w: 92.0, h: 132.0 },
      { position: 8, x: 318.1, y: 151.0, w: 92.0, h: 132.0 }
    ],
  },
  "e2-f1": {
    width: 980.12,
    height: 641.55,
    spots: [
      { position: 1, x: 600.7, y: 154.1, w: 92.0, h: 132.0 },
      { position: 2, x: 667.4, y: 154.1, w: 92.0, h: 132.0 },
      { position: 3, x: 781.5, y: 303.2, w: 92.0, h: 132.0 },
      { position: 4, x: 685.4, y: 303.2, w: 92.0, h: 132.0 },
      { position: 5, x: 512.6, y: 303.2, w: 92.0, h: 132.0 },
      { position: 6, x: 223.3, y: 303.2, w: 92.0, h: 132.0 },
      { position: 7, x: 139.6, y: 303.2, w: 92.0, h: 132.0 },
      { position: 8, x: 137.2, y: 154.1, w: 92.0, h: 132.0 }
    ],
  },
  "e2-f2": {
    width: 971.12,
    height: 644.92,
    spots: [
      { position: 1, x: 598.5, y: 158.6, w: 92.0, h: 132.0 },
      { position: 2, x: 665.1, y: 158.6, w: 92.0, h: 132.0 },
      { position: 3, x: 779.3, y: 307.7, w: 92.0, h: 132.0 },
      { position: 4, x: 683.2, y: 307.7, w: 92.0, h: 132.0 },
      { position: 5, x: 510.3, y: 307.7, w: 92.0, h: 132.0 },
      { position: 6, x: 221.1, y: 307.7, w: 92.0, h: 132.0 },
      { position: 7, x: 137.4, y: 307.7, w: 92.0, h: 132.0 },
      { position: 8, x: 135.0, y: 158.6, w: 92.0, h: 132.0 }
    ],
  },
  "e2-f3": {
    width: 974.49,
    height: 640.42,
    spots: [
      { position: 1, x: 601.9, y: 154.1, w: 92.0, h: 132.0 },
      { position: 2, x: 668.5, y: 154.1, w: 92.0, h: 132.0 },
      { position: 3, x: 782.7, y: 303.2, w: 92.0, h: 132.0 },
      { position: 4, x: 686.5, y: 303.2, w: 92.0, h: 132.0 },
      { position: 5, x: 513.7, y: 303.2, w: 92.0, h: 132.0 },
      { position: 6, x: 224.5, y: 303.2, w: 92.0, h: 132.0 },
      { position: 7, x: 140.7, y: 303.2, w: 92.0, h: 132.0 },
      { position: 8, x: 138.3, y: 154.1, w: 92.0, h: 132.0 }
    ],
  },
  "e2-f4": {
    width: 972.24,
    height: 641.55,
    spots: [
      { position: 1, x: 599.6, y: 154.1, w: 92.0, h: 132.0 },
      { position: 2, x: 666.3, y: 154.1, w: 92.0, h: 132.0 },
      { position: 3, x: 780.4, y: 303.2, w: 92.0, h: 132.0 },
      { position: 4, x: 684.3, y: 303.2, w: 92.0, h: 132.0 },
      { position: 5, x: 511.4, y: 303.2, w: 92.0, h: 132.0 },
      { position: 6, x: 222.2, y: 303.2, w: 92.0, h: 132.0 },
      { position: 7, x: 138.5, y: 303.2, w: 92.0, h: 132.0 },
      { position: 8, x: 136.1, y: 154.1, w: 92.0, h: 132.0 }
    ],
  },
  "e2-f5": {
    width: 973.37,
    height: 642.67,
    spots: [
      { position: 1, x: 598.5, y: 155.3, w: 92.0, h: 132.0 },
      { position: 2, x: 665.1, y: 155.3, w: 92.0, h: 132.0 },
      { position: 3, x: 779.3, y: 304.3, w: 92.0, h: 132.0 },
      { position: 4, x: 683.2, y: 304.3, w: 92.0, h: 132.0 },
      { position: 5, x: 510.3, y: 304.3, w: 92.0, h: 132.0 },
      { position: 6, x: 221.1, y: 304.3, w: 92.0, h: 132.0 },
      { position: 7, x: 137.4, y: 304.3, w: 92.0, h: 132.0 },
      { position: 8, x: 135.0, y: 155.3, w: 92.0, h: 132.0 }
    ],
  },
  "e2-f6": {
    width: 973.38,
    height: 638.17,
    spots: [
      { position: 1, x: 599.6, y: 149.6, w: 92.0, h: 132.0 },
      { position: 2, x: 666.3, y: 149.6, w: 92.0, h: 132.0 },
      { position: 3, x: 780.4, y: 298.7, w: 92.0, h: 132.0 },
      { position: 4, x: 684.3, y: 298.7, w: 92.0, h: 132.0 },
      { position: 5, x: 511.4, y: 298.7, w: 92.0, h: 132.0 },
      { position: 6, x: 222.2, y: 298.7, w: 92.0, h: 132.0 },
      { position: 7, x: 138.5, y: 298.7, w: 92.0, h: 132.0 },
      { position: 8, x: 136.1, y: 149.6, w: 92.0, h: 132.0 }
    ],
  },
  "e2-f7": {
    width: 973.38,
    height: 640.42,
    spots: [
      { position: 1, x: 601.9, y: 150.8, w: 92.0, h: 132.0 },
      { position: 2, x: 668.5, y: 150.8, w: 92.0, h: 132.0 },
      { position: 3, x: 782.7, y: 299.8, w: 92.0, h: 132.0 },
      { position: 4, x: 686.5, y: 299.8, w: 92.0, h: 132.0 },
      { position: 5, x: 513.7, y: 299.8, w: 92.0, h: 132.0 },
      { position: 6, x: 224.5, y: 299.8, w: 92.0, h: 132.0 },
      { position: 7, x: 140.7, y: 299.8, w: 92.0, h: 132.0 },
      { position: 8, x: 138.3, y: 150.8, w: 92.0, h: 132.0 }
    ],
  },
  "e2-f8": {
    width: 971.12,
    height: 640.42,
    spots: [
      { position: 1, x: 599.6, y: 153.0, w: 92.0, h: 132.0 },
      { position: 2, x: 666.3, y: 153.0, w: 92.0, h: 132.0 },
      { position: 3, x: 780.4, y: 302.1, w: 92.0, h: 132.0 },
      { position: 4, x: 684.3, y: 302.1, w: 92.0, h: 132.0 },
      { position: 5, x: 511.4, y: 302.1, w: 92.0, h: 132.0 },
      { position: 6, x: 222.2, y: 302.1, w: 92.0, h: 132.0 },
      { position: 7, x: 138.5, y: 302.1, w: 92.0, h: 132.0 },
      { position: 8, x: 136.1, y: 153.0, w: 92.0, h: 132.0 }
    ],
  },
  "e2-f9": {
    width: 969.99,
    height: 642.67,
    spots: [
      { position: 1, x: 600.7, y: 157.5, w: 92.0, h: 132.0 },
      { position: 2, x: 667.4, y: 157.5, w: 92.0, h: 132.0 },
      { position: 3, x: 781.5, y: 306.6, w: 92.0, h: 132.0 },
      { position: 4, x: 685.4, y: 306.6, w: 92.0, h: 132.0 },
      { position: 5, x: 512.6, y: 306.6, w: 92.0, h: 132.0 },
      { position: 6, x: 223.3, y: 306.6, w: 92.0, h: 132.0 },
      { position: 7, x: 139.6, y: 306.6, w: 92.0, h: 132.0 },
      { position: 8, x: 137.2, y: 157.5, w: 92.0, h: 132.0 }
    ],
  },
};

export function sheetKey(section: 1 | 2, floor: number) {
  return `e${section}-f${floor}`;
}

