export interface Shade {
  code: string;
  hex: string;
}

export interface ColorFamily {
  id: string;
  name: string;
  /** Swatch shown in the main colour palette. */
  hex: string;
  /** Shade matrix, row by row from lightest to deepest. */
  shades: Shade[][];
}

interface FamilySpec {
  id: string;
  name: string;
  prefix: string;
  /** Hue of each column in the shade matrix, in degrees. */
  hues: number[];
  /** Saturation of each column, 0-100. */
  saturations: number[];
}

/** Lightness of each row in the shade matrix, lightest first. */
const ROW_LIGHTNESS = [92, 82, 70, 58, 46, 34];

/** Row and column of the shade used as the family's main swatch. */
const MAIN_ROW = 3;
const MAIN_COLUMN = 2;

function hslToHex(h: number, s: number, l: number): string {
  const sat = s / 100;
  const light = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sat * Math.min(light, 1 - light);
  const channel = (n: number) => {
    const value = light - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(255 * value)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`;
}

const FAMILY_SPECS: FamilySpec[] = [
  { id: 'whites', name: 'Whites & Neutrals', prefix: 'WN', hues: [40, 30, 45, 60, 200, 20], saturations: [18, 14, 10, 8, 8, 6] },
  { id: 'greys', name: 'Greys', prefix: 'GY', hues: [210, 220, 0, 30, 200, 260], saturations: [6, 10, 0, 5, 14, 6] },
  { id: 'yellows', name: 'Yellows', prefix: 'YL', hues: [42, 46, 50, 54, 58, 48], saturations: [90, 80, 85, 75, 70, 55] },
  { id: 'oranges', name: 'Oranges', prefix: 'OR', hues: [18, 22, 26, 30, 34, 26], saturations: [85, 80, 85, 80, 75, 55] },
  { id: 'reds', name: 'Reds', prefix: 'RD', hues: [350, 355, 0, 5, 10, 2], saturations: [70, 75, 72, 70, 68, 48] },
  { id: 'pinks', name: 'Pinks', prefix: 'PK', hues: [320, 328, 336, 342, 348, 336], saturations: [60, 65, 68, 65, 60, 40] },
  { id: 'purples', name: 'Purples', prefix: 'PR', hues: [255, 265, 275, 285, 295, 275], saturations: [45, 48, 50, 48, 45, 28] },
  { id: 'blues', name: 'Blues', prefix: 'BL', hues: [200, 208, 216, 224, 232, 216], saturations: [60, 62, 60, 58, 55, 35] },
  { id: 'teals', name: 'Teals & Aquas', prefix: 'TL', hues: [168, 174, 180, 186, 192, 180], saturations: [50, 52, 55, 52, 50, 30] },
  { id: 'greens', name: 'Greens', prefix: 'GN', hues: [90, 105, 120, 135, 150, 120], saturations: [40, 42, 40, 42, 40, 22] },
  { id: 'browns', name: 'Browns & Beiges', prefix: 'BR', hues: [22, 26, 30, 34, 38, 30], saturations: [45, 40, 42, 38, 35, 22] },
];

function buildFamily(spec: FamilySpec): ColorFamily {
  const shades = ROW_LIGHTNESS.map((lightness, row) =>
    spec.hues.map((hue, column) => ({
      code: `${spec.prefix}-${row + 1}${String(column + 1).padStart(2, '0')}`,
      hex: hslToHex(hue, spec.saturations[column], lightness),
    })),
  );
  return {
    id: spec.id,
    name: spec.name,
    hex: shades[MAIN_ROW][MAIN_COLUMN].hex,
    shades,
  };
}

export const COLOR_FAMILIES: ColorFamily[] = FAMILY_SPECS.map(buildFamily);
