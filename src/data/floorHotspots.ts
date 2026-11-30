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
      { position: 1, x: 675.3, y: 83.8, w: 177.7, h: 183.0 },
      { position: 2, x: 766.9, y: 127.9, w: 176.5, h: 372.6 },
      { position: 3, x: 582.6, y: 319.7, w: 184.3, h: 218.3 },
      { position: 4, x: 412.7, y: 319.7, w: 177.7, h: 216.1 },
      { position: 5, x: 236.1, y: 315.3, w: 179.9, h: 220.5 },
      { position: 6, x: 45.2, y: 116.9, w: 193.1, h: 385.9 },
      { position: 7, x: 152.3, y: 81.6, w: 172.1, h: 181.9 },
      { position: 8, x: 327.7, y: 87.1, w: 178.8, h: 179.7 }
    ],
  },
  "e1-f2": {
    width: 964.37,
    height: 634.80,
    spots: [
      { position: 1, x: 674.1, y: 78.2, w: 177.7, h: 183.0 },
      { position: 2, x: 765.8, y: 122.3, w: 176.5, h: 372.6 },
      { position: 3, x: 581.5, y: 314.1, w: 184.3, h: 218.3 },
      { position: 4, x: 411.6, y: 314.1, w: 177.7, h: 216.1 },
      { position: 5, x: 234.9, y: 309.7, w: 179.9, h: 220.5 },
      { position: 6, x: 44.1, y: 111.3, w: 193.1, h: 385.9 },
      { position: 7, x: 151.2, y: 76.0, w: 172.1, h: 181.9 },
      { position: 8, x: 326.5, y: 81.5, w: 178.8, h: 179.7 }
    ],
  },
  "e1-f3": {
    width: 967.74,
    height: 644.92,
    spots: [
      { position: 1, x: 675.3, y: 83.8, w: 177.7, h: 183.0 },
      { position: 2, x: 766.9, y: 127.9, w: 176.5, h: 372.6 },
      { position: 3, x: 582.6, y: 319.7, w: 184.3, h: 218.3 },
      { position: 4, x: 412.7, y: 319.7, w: 177.7, h: 216.1 },
      { position: 5, x: 236.1, y: 315.3, w: 179.9, h: 220.5 },
      { position: 6, x: 45.2, y: 116.9, w: 193.1, h: 385.9 },
      { position: 7, x: 152.3, y: 81.6, w: 172.1, h: 181.9 },
      { position: 8, x: 327.7, y: 87.1, w: 178.8, h: 179.7 }
    ],
  },
  "e1-f4": {
    width: 960.99,
    height: 634.79,
    spots: [
      { position: 1, x: 674.1, y: 79.3, w: 177.7, h: 183.0 },
      { position: 2, x: 765.8, y: 123.4, w: 176.5, h: 372.6 },
      { position: 3, x: 581.5, y: 315.2, w: 184.3, h: 218.3 },
      { position: 4, x: 411.6, y: 315.2, w: 177.7, h: 216.1 },
      { position: 5, x: 234.9, y: 310.8, w: 179.9, h: 220.5 },
      { position: 6, x: 44.1, y: 112.4, w: 193.1, h: 385.9 },
      { position: 7, x: 151.2, y: 77.1, w: 172.1, h: 181.9 },
      { position: 8, x: 326.5, y: 82.6, w: 178.8, h: 179.7 }
    ],
  },
  "e1-f5": {
    width: 965.49,
    height: 638.17,
    spots: [
      { position: 1, x: 673.0, y: 80.4, w: 177.7, h: 183.0 },
      { position: 2, x: 764.6, y: 124.6, w: 176.5, h: 372.6 },
      { position: 3, x: 580.3, y: 316.4, w: 184.3, h: 218.3 },
      { position: 4, x: 410.5, y: 316.4, w: 177.7, h: 216.1 },
      { position: 5, x: 233.8, y: 312.0, w: 179.9, h: 220.5 },
      { position: 6, x: 42.9, y: 113.6, w: 193.1, h: 385.9 },
      { position: 7, x: 150.0, y: 78.2, w: 172.1, h: 181.9 },
      { position: 8, x: 325.4, y: 83.7, w: 178.8, h: 179.7 }
    ],
  },
  "e1-f6": {
    width: 981.24,
    height: 638.17,
    spots: [
      { position: 1, x: 675.3, y: 80.4, w: 177.7, h: 183.0 },
      { position: 2, x: 766.9, y: 124.6, w: 176.5, h: 372.6 },
      { position: 3, x: 582.6, y: 316.4, w: 184.3, h: 218.3 },
      { position: 4, x: 412.7, y: 316.4, w: 177.7, h: 216.1 },
      { position: 5, x: 236.1, y: 312.0, w: 179.9, h: 220.5 },
      { position: 6, x: 45.2, y: 113.6, w: 193.1, h: 385.9 },
      { position: 7, x: 152.3, y: 78.2, w: 172.1, h: 181.9 },
      { position: 8, x: 327.7, y: 83.7, w: 178.8, h: 179.7 }
    ],
  },
  "e1-f7": {
    width: 974.49,
    height: 635.92,
    spots: [
      { position: 1, x: 675.3, y: 75.9, w: 177.7, h: 183.0 },
      { position: 2, x: 766.9, y: 120.1, w: 176.5, h: 372.6 },
      { position: 3, x: 582.6, y: 311.9, w: 184.3, h: 218.3 },
      { position: 4, x: 412.7, y: 311.9, w: 177.7, h: 216.1 },
      { position: 5, x: 236.1, y: 307.5, w: 179.9, h: 220.5 },
      { position: 6, x: 45.2, y: 109.1, w: 193.1, h: 385.9 },
      { position: 7, x: 152.3, y: 73.7, w: 172.1, h: 181.9 },
      { position: 8, x: 327.7, y: 79.2, w: 178.8, h: 179.7 }
    ],
  },
  "e1-f8": {
    width: 975.62,
    height: 630.29,
    spots: [
      { position: 1, x: 675.3, y: 72.5, w: 177.7, h: 183.0 },
      { position: 2, x: 766.9, y: 116.7, w: 176.5, h: 372.6 },
      { position: 3, x: 582.6, y: 308.5, w: 184.3, h: 218.3 },
      { position: 4, x: 412.7, y: 308.5, w: 177.7, h: 216.1 },
      { position: 5, x: 236.1, y: 304.1, w: 179.9, h: 220.5 },
      { position: 6, x: 45.2, y: 105.7, w: 193.1, h: 385.9 },
      { position: 7, x: 152.3, y: 70.3, w: 172.1, h: 181.9 },
      { position: 8, x: 327.7, y: 75.8, w: 178.8, h: 179.7 }
    ],
  },
  "e1-f9": {
    width: 975.62,
    height: 637.05,
    spots: [
      { position: 1, x: 673.0, y: 79.3, w: 177.7, h: 183.0 },
      { position: 2, x: 764.6, y: 123.4, w: 176.5, h: 372.6 },
      { position: 3, x: 580.3, y: 315.2, w: 184.3, h: 218.3 },
      { position: 4, x: 410.5, y: 315.2, w: 177.7, h: 216.1 },
      { position: 5, x: 233.8, y: 310.8, w: 179.9, h: 220.5 },
      { position: 6, x: 42.9, y: 112.4, w: 193.1, h: 385.9 },
      { position: 7, x: 150.0, y: 77.1, w: 172.1, h: 181.9 },
      { position: 8, x: 325.4, y: 82.6, w: 178.8, h: 179.7 }
    ],
  },
  "e2-f1": {
    width: 980.12,
    height: 641.55,
    spots: [
      { position: 1, x: 506.6, y: 85.7, w: 178.8, h: 179.7 },
      { position: 2, x: 688.7, y: 80.2, w: 172.1, h: 181.9 },
      { position: 3, x: 785.2, y: 115.6, w: 193.1, h: 385.9 },
      { position: 4, x: 597.1, y: 314.0, w: 179.9, h: 220.5 },
      { position: 5, x: 422.7, y: 318.4, w: 177.7, h: 216.1 },
      { position: 6, x: 245.2, y: 318.4, w: 184.3, h: 218.3 },
      { position: 7, x: 69.7, y: 126.6, w: 176.5, h: 372.6 },
      { position: 8, x: 160.1, y: 82.4, w: 177.7, h: 183.0 }
    ],
  },
  "e2-f2": {
    width: 971.12,
    height: 644.92,
    spots: [
      { position: 1, x: 504.4, y: 90.2, w: 178.8, h: 179.7 },
      { position: 2, x: 686.4, y: 84.7, w: 172.1, h: 181.9 },
      { position: 3, x: 783.0, y: 120.1, w: 193.1, h: 385.9 },
      { position: 4, x: 594.9, y: 318.5, w: 179.9, h: 220.5 },
      { position: 5, x: 420.4, y: 322.9, w: 177.7, h: 216.1 },
      { position: 6, x: 243.0, y: 322.9, w: 184.3, h: 218.3 },
      { position: 7, x: 67.5, y: 131.1, w: 176.5, h: 372.6 },
      { position: 8, x: 157.9, y: 86.9, w: 177.7, h: 183.0 }
    ],
  },
  "e2-f3": {
    width: 974.49,
    height: 640.42,
    spots: [
      { position: 1, x: 507.8, y: 85.7, w: 178.8, h: 179.7 },
      { position: 2, x: 689.8, y: 80.2, w: 172.1, h: 181.9 },
      { position: 3, x: 786.4, y: 115.6, w: 193.1, h: 385.9 },
      { position: 4, x: 598.2, y: 314.0, w: 179.9, h: 220.5 },
      { position: 5, x: 423.8, y: 318.4, w: 177.7, h: 216.1 },
      { position: 6, x: 246.4, y: 318.4, w: 184.3, h: 218.3 },
      { position: 7, x: 70.8, y: 126.6, w: 176.5, h: 372.6 },
      { position: 8, x: 161.2, y: 82.4, w: 177.7, h: 183.0 }
    ],
  },
  "e2-f4": {
    width: 972.24,
    height: 641.55,
    spots: [
      { position: 1, x: 505.5, y: 85.7, w: 178.8, h: 179.7 },
      { position: 2, x: 687.6, y: 80.2, w: 172.1, h: 181.9 },
      { position: 3, x: 784.1, y: 115.6, w: 193.1, h: 385.9 },
      { position: 4, x: 596.0, y: 314.0, w: 179.9, h: 220.5 },
      { position: 5, x: 421.5, y: 318.4, w: 177.7, h: 216.1 },
      { position: 6, x: 244.1, y: 318.4, w: 184.3, h: 218.3 },
      { position: 7, x: 68.6, y: 126.6, w: 176.5, h: 372.6 },
      { position: 8, x: 159.0, y: 82.4, w: 177.7, h: 183.0 }
    ],
  },
  "e2-f5": {
    width: 973.37,
    height: 642.67,
    spots: [
      { position: 1, x: 504.4, y: 86.9, w: 178.8, h: 179.7 },
      { position: 2, x: 686.4, y: 81.4, w: 172.1, h: 181.9 },
      { position: 3, x: 783.0, y: 116.7, w: 193.1, h: 385.9 },
      { position: 4, x: 594.9, y: 315.1, w: 179.9, h: 220.5 },
      { position: 5, x: 420.4, y: 319.5, w: 177.7, h: 216.1 },
      { position: 6, x: 243.0, y: 319.5, w: 184.3, h: 218.3 },
      { position: 7, x: 67.5, y: 127.7, w: 176.5, h: 372.6 },
      { position: 8, x: 157.9, y: 83.6, w: 177.7, h: 183.0 }
    ],
  },
  "e2-f6": {
    width: 973.38,
    height: 638.17,
    spots: [
      { position: 1, x: 505.5, y: 81.2, w: 178.8, h: 179.7 },
      { position: 2, x: 687.6, y: 75.7, w: 172.1, h: 181.9 },
      { position: 3, x: 784.1, y: 111.1, w: 193.1, h: 385.9 },
      { position: 4, x: 596.0, y: 309.5, w: 179.9, h: 220.5 },
      { position: 5, x: 421.5, y: 313.9, w: 177.7, h: 216.1 },
      { position: 6, x: 244.1, y: 313.9, w: 184.3, h: 218.3 },
      { position: 7, x: 68.6, y: 122.1, w: 176.5, h: 372.6 },
      { position: 8, x: 159.0, y: 77.9, w: 177.7, h: 183.0 }
    ],
  },
  "e2-f7": {
    width: 973.38,
    height: 640.42,
    spots: [
      { position: 1, x: 507.8, y: 82.4, w: 178.8, h: 179.7 },
      { position: 2, x: 689.8, y: 76.9, w: 172.1, h: 181.9 },
      { position: 3, x: 786.4, y: 112.2, w: 193.1, h: 385.9 },
      { position: 4, x: 598.2, y: 310.6, w: 179.9, h: 220.5 },
      { position: 5, x: 423.8, y: 315.0, w: 177.7, h: 216.1 },
      { position: 6, x: 246.4, y: 315.0, w: 184.3, h: 218.3 },
      { position: 7, x: 70.8, y: 123.2, w: 176.5, h: 372.6 },
      { position: 8, x: 161.2, y: 79.1, w: 177.7, h: 183.0 }
    ],
  },
  "e2-f8": {
    width: 971.12,
    height: 640.42,
    spots: [
      { position: 1, x: 505.5, y: 84.6, w: 178.8, h: 179.7 },
      { position: 2, x: 687.6, y: 79.1, w: 172.1, h: 181.9 },
      { position: 3, x: 784.1, y: 114.5, w: 193.1, h: 385.9 },
      { position: 4, x: 596.0, y: 312.9, w: 179.9, h: 220.5 },
      { position: 5, x: 421.5, y: 317.3, w: 177.7, h: 216.1 },
      { position: 6, x: 244.1, y: 317.3, w: 184.3, h: 218.3 },
      { position: 7, x: 68.6, y: 125.5, w: 176.5, h: 372.6 },
      { position: 8, x: 159.0, y: 81.3, w: 177.7, h: 183.0 }
    ],
  },
  "e2-f9": {
    width: 969.99,
    height: 642.67,
    spots: [
      { position: 1, x: 506.6, y: 89.1, w: 178.8, h: 179.7 },
      { position: 2, x: 688.7, y: 83.6, w: 172.1, h: 181.9 },
      { position: 3, x: 785.2, y: 119.0, w: 193.1, h: 385.9 },
      { position: 4, x: 597.1, y: 317.4, w: 179.9, h: 220.5 },
      { position: 5, x: 422.7, y: 321.8, w: 177.7, h: 216.1 },
      { position: 6, x: 245.2, y: 321.8, w: 184.3, h: 218.3 },
      { position: 7, x: 69.7, y: 130.0, w: 176.5, h: 372.6 },
      { position: 8, x: 160.1, y: 85.8, w: 177.7, h: 183.0 }
    ],
  },
};

export function sheetKey(section: 1 | 2, floor: number) {
  return `e${section}-f${floor}`;
}

