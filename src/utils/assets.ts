import fs from "node:fs";
import path from "node:path";

export interface IconCategory {
  category: string;
  label: string;
  icons: string[];
}

const EXCLUDED_DUPLICATE_ICONS = new Set(["arrows/arrows-33", "arrows/arrows-54"]);

const CATEGORY_LABELS: Record<string, string> = {
  "alerts-feedback": "Alerts & feedback",
  "finance-ecommerce": "Finance & eCommerce",
  "maps-travel": "Maps & travel",
  "media-devices": "Media & devices",
};

export function getFoundationIconCatalog(): IconCategory[] {
  const root = path.resolve(process.cwd(), "foundations/icons");
  if (!fs.existsSync(root)) return [];

  const categories = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  return categories.map((cat) => {
    const catDir = path.join(root, cat);
    const icons = fs
      .readdirSync(catDir)
      .filter((f) => f.endsWith(".svg"))
      .map((f) => f.replace(/\.svg$/i, ""))
      .filter((name) => !EXCLUDED_DUPLICATE_ICONS.has(`${cat}/${name}`))
      .sort();
    const label =
      CATEGORY_LABELS[cat] ??
      cat
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    return { category: cat, label, icons };
  });
}

export function getPublicAssetList(relDir: string): string[] {
  const dir = path.resolve(process.cwd(), "public", relDir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(svg|png|jpe?g|webp)$/i.test(f))
    .sort();
}
