export function normalizeTitle(value) {
  if (typeof value !== 'string') return null;
  const title = value.trim();
  return title.length >= 3 && title.length <= 60
    ? title : null;
}
