type Mods = Record<string, boolean | string | undefined>;

export function classNamesss(
  cls: string,
  mods: Mods,
  additional: string[],
): string {
  return [
    cls,
    ...Object.entries(mods)
      .filter(([key, value]) => Boolean(value))
      .map(([key, value]) => key),
    ...additional,
  ].join(" ");
}
classNamesss("123", { "111": true, "222": false }, ["456", "789"]);
