export function shortenHash(value, visible = 10) {
  if (!value) return "";
  if (value.length <= visible) return value;
  return `${value.slice(0, visible)}...`;
}

export function asUpper(value) {
  return (value ?? "").toUpperCase();
}
