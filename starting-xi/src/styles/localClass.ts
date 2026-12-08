type StyleMap = Record<string, string | undefined>;

export function localClass(styles: StyleMap, names: string | undefined): string {
  if (!names) return '';
  return names
    .trim()
    .split(/\s+/)
    .map((name) => Object.entries(styles).find(([key]) => key === name)?.[1])
    .filter((name): name is string => Boolean(name))
    .join(' ');
}
