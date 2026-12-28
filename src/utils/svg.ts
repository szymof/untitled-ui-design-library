import fs from "node:fs";
import path from "node:path";

let svgInstanceCounter = 0;

/**
 * Deduplicate internal SVG IDs and url(#...) / href="#..." references
 * so multiple instances on the same page never collide.
 */
export function scopeSvgIds(rawSvg: string): string {
  svgInstanceCounter += 1;
  const suffix = `-svg-${svgInstanceCounter}`;
  const ids: string[] = [];

  const withScopedIds = rawSvg.replace(/\bid="([^"]+)"/g, (_match, id: string) => {
    ids.push(id);
    return `id="${id}${suffix}"`;
  });

  if (ids.length === 0) return withScopedIds;

  let result = withScopedIds;
  for (const id of ids) {
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    result = result
      .replace(new RegExp(`url\\(#${escaped}\\)`, "g"), `url(#${id}${suffix})`)
      .replace(new RegExp(`(href|xlink:href)="#${escaped}"`, "g"), `$1="#${id}${suffix}"`);
  }
  return result;
}

/**
 * Read an SVG file from foundations/icons or public/assets/misc-icons.
 */
export function readIconSvg(name: string, source: "foundations" | "misc" = "foundations"): string | null {
  const cleanName = name.replace(/^\/+/, "").replace(/\.svg$/i, "");
  const baseDir =
    source === "misc"
      ? path.resolve(process.cwd(), "public/assets/misc-icons")
      : path.resolve(process.cwd(), "foundations/icons");

  const filePath = path.resolve(baseDir, `${cleanName}.svg`);
  if (!filePath.startsWith(baseDir + path.sep) || !fs.existsSync(filePath)) {
    return null;
  }
  return scopeSvgIds(fs.readFileSync(filePath, "utf-8"));
}
