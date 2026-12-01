import { christmasGifts } from "@/data/navidad-2026";

export type Priority = "me encantaría" | "me gustaría" | "sería bacán";
export type PriceRange = "bajo" | "medio" | "alto" | "premium";
export type Category =
  | "ropa"
  | "juegos"
  | "pc"
  | "hobby"
  | "setup"
  | "otros";

export interface GiftOption {
  name: string;
  label: "principal" | "alternativa" | "opcion" | "referencia";
  referencePrice: number | null;
  store: string;
  url: string;
}

export type GiftFunding =
  | { kind: "abono"; goal: number; contributed: number }
  | { kind: "regalo"; reserved: boolean };

export interface WishlistItem {
  id: string;
  name: string;
  description: string;
  category: Category;
  priceRange?: PriceRange;
  images: string[];
  link?: string;
  isSteam?: boolean;
  priority?: number;
  priceMin?: number;
  priceMax?: number;
  funding?: GiftFunding;
  options?: GiftOption[];
}

export const categories: { value: Category; label: string }[] = [
  { value: "ropa", label: "Ropa / Accesorios" },
  { value: "juegos", label: "Juegos / Hobbies" },
  { value: "pc", label: "PC" },
  { value: "hobby", label: "Hobby" },
  { value: "setup", label: "Setup" },
  { value: "otros", label: "Otros" },
];

export const priceRanges: { value: PriceRange; label: string; description: string }[] = [
  { value: "bajo", label: "Bajo", description: "Menos de $20.000" },
  { value: "medio", label: "Medio", description: "$20.000 - $60.000" },
  { value: "alto", label: "Alto", description: "$60.000 - $150.000" },
  { value: "premium", label: "Premium", description: "Más de $150.000" },
];

export const priorities: { value: Priority; label: string }[] = [
  { value: "me encantaría", label: "Me encantaría" },
  { value: "me gustaría", label: "Me gustaría" },
  { value: "sería bacán", label: "Sería bacán" },
];

const localWebpAssets = [
  "/monster.webp",
  "/cartas.webp",
  "/cartas2.webp",
  "/cartas3.webp",
  "/zapatillas.webp",
  "/zapatillas2.webp",
  "/zapatillas3.webp",
  "/hoodie.webp",
  "/hoodie2.webp",
  "/hoodie3.webp",
  "/hoodie4.webp",
];

function normalizeBaseName(assetPath: string): string {
  const fileName = assetPath.split("/").pop() ?? "";
  const nameWithoutExtension = fileName.replace(/\.webp$/i, "");
  return nameWithoutExtension.replace(/[-_ ]?\d+$/, "").toLowerCase();
}

function sortVariantPaths(paths: string[]): string[] {
  return [...paths].sort((a, b) =>
    a.localeCompare(b, "es", { numeric: true, sensitivity: "base" })
  );
}

const groupedImageMap = localWebpAssets.reduce<Map<string, string[]>>((acc, assetPath) => {
  const baseName = normalizeBaseName(assetPath);
  const current = acc.get(baseName) ?? [];
  current.push(assetPath);
  acc.set(baseName, current);
  return acc;
}, new Map<string, string[]>());

const productDetails: Record<
  string,
  Pick<WishlistItem, "name" | "description" | "category" | "priceRange" | "priority"> & {
    link?: string;
    isSteam?: boolean;
  }
> = {
  monster: {
    priority: 6,
    name: "Monster",
    description: "Six pack de monster sin azúcar. Que no sea blanca.",
    category: "ropa",
    priceRange: "medio",
  },
  zapatillas: {
    priority: 2,
    name: "Zapatillas C1RCA 205 SE The Cult",
    description:
      "Gamuza café con suela clara, estilo Campus como las otras fotos de referencia.",
    category: "ropa",
    priceRange: "alto",
    link: "https://circa.cl/shop/product/15023-205-se-the-cult-6711",
  },
  hoodie: {
    priority: 1,
    name: "Hoodies oversized",
    description:
      "Oversized, idealmente con estampado en la espalda. El color da lo mismo mientras no sea chillón (café, burdeos, gris oscuro van bien).",
    category: "ropa",
    priceRange: "medio",
  },
  cartas: {
    priority: 7,
    name: "Cartas",
    description: "Puede ser Memento Mori, Orbit Deck, Touch Origin.",
    category: "ropa",
    priceRange: "medio",
  },

};

function priceRangeFor(maxPrice: number): PriceRange {
  if (maxPrice < 20000) return "bajo";
  if (maxPrice <= 60000) return "medio";
  if (maxPrice <= 150000) return "alto";
  return "premium";
}

const christmasItems: WishlistItem[] = christmasGifts
  .filter((gift) => !gift.hidden)
  .map(({ priceMin, priceMax, ...gift }) => ({
    ...gift,
    priceMin,
    priceMax,
    priceRange: priceMax !== undefined ? priceRangeFor(priceMax) : undefined,
  }));

const referenceItems: WishlistItem[] = Object.entries(productDetails)
  .map(([baseName, details], index) => ({
    id: String(index + 1),
    ...details,
    images: sortVariantPaths(groupedImageMap.get(baseName) ?? []),
  }))
  .filter((item) => item.images.length > 0);

export const wishlistItems: WishlistItem[] = [...christmasItems, ...referenceItems].sort(
  (a, b) => (a.priority ?? Number.POSITIVE_INFINITY) - (b.priority ?? Number.POSITIVE_INFINITY)
);

export const siteConfig = {
  name: "Mango",
 
};
