const assets = import.meta.glob<string>(
  ['../homepage/assets/**/*.{webp,png,mp4}', '!../homepage/assets/work/**', '!../homepage/assets/services/**', '!../homepage/assets/industries/**', '!../homepage/assets/solutions/**'],
  { eager: true, query: '?url', import: 'default' },
);

export function asset(path: string): string {
  return assets[`../homepage/assets/${path}`];
}
