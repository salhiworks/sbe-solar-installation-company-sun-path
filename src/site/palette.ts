// Noonmark's colours. Two kinds, on purpose:
//  - ACCENTS colour buttons and links. Every one keeps white text readable on
//    it and stays readable as text on the sky, sky-2 and sun-wash backgrounds
//    (WCAG AA, 4.5:1 or more; measured in DESIGN.md) — the owner picks one in
//    the dashboard and cannot pick anything else.
//  - The sun (the warm disc on the dial and the arcs) and the dusk navy belong
//    to the sun-path drawing and are fixed in the stylesheet: they mean
//    something (the sun and the night sky), so they are not decoration the
//    owner changes. The sun colour is never used for text.
export const ACCENTS = [
  { value: '#b03d12', label: 'Ember' }, // 5.96:1 with white, 5.44:1 on sky, 4.90:1 on sky-2
  { value: '#1d4f91', label: 'Cell blue' }, // 8.14:1, 7.43:1, 6.70:1
  { value: '#0f5e57', label: 'Verdigris' }, // 7.61:1, 6.94:1, 6.26:1
  { value: '#6a3e8e', label: 'Twilight' }, // 7.80:1, 7.11:1, 6.42:1
  { value: '#14213a', label: 'Dusk' }, // 16.05:1, 14.64:1, 13.20:1
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A darker shade of an approved accent for hover and pressed states (contrast only goes up). */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.82);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}
