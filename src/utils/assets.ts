import fs from "node:fs";
import path from "node:path";

export interface IconCategory {
  category: string;
  label: string;
  icons: string[];
}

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
      .sort();
    const label = cat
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
