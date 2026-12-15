export const INSTAGRAM_HANDLE = "@auraclothcorner";
export const INSTAGRAM_URL = "https://www.instagram.com/auraclothcorner/";
export const INSTAGRAM_DM_URL = "https://ig.me/m/auraclothcorner";

export type ProductTag = "unstitched" | "festive" | "new";
export type Swatch = { name: string; value: string };
export type Product = {
  id: string;
  name: string;
  detail: string;
  description: string;
  fabric: string;
  price: number;
  image: string;
  tags: ProductTag[];
  colors: [Swatch, ...Swatch[]];
};

export const FILTERS = [
  { id: "all", label: "All" },
  { id: "unstitched", label: "Unstitched" },
  { id: "festive", label: "Festive" },
  { id: "new", label: "New Arrivals" },
] as const;
export type FilterId = (typeof FILTERS)[number]["id"];

export function toFilterId(value: string | undefined): FilterId {
  return FILTERS.find((f) => f.id === value)?.id ?? "all";
}

export const PRODUCTS: Product[] = [
  {
    id: "neelam-shawl-edit",
    name: "Neelam Shawl Edit",
    detail: "Deep teal · embroidered border shawl",
    description:
      "Rich teal unstitched ensemble paired with a woven border shawl and intricate neckline work for evening gatherings.",
    fabric: "Embroidered shirt 3m · Woven shawl 2.5m · Dyed trouser 2.5m",
    price: 11500,
    image: "/images/A.jpeg",
    tags: ["festive", "new"],
    colors: [
      { name: "Deep Teal", value: "#1E4658" },
      { name: "Antique Gold", value: "#9A7B4F" },
    ],
  },
  {
    id: "arghawan-royal",
    name: "Arghawan Royal",
    detail: "Plum & ivory · heavy festive embroidery",
    description:
      "Regal plum fabric accented with ivory border motifs and detailed sleeves, tailored for formal occasions.",
    fabric: "Embroidered front & sleeves · Organza dupatta 2.5m · Raw silk trouser",
    price: 14800,
    image: "/images/B.jpeg",
    tags: ["festive", "new"],
    colors: [
      { name: "Royal Plum", value: "#47253C" },
      { name: "Ivory", value: "#EFE8DA" },
    ],
  },
  {
    id: "shab-e-noor",
    name: "Shab-e-Noor",
    detail: "Midnight navy · resham & zari panels",
    description:
      "Midnight blue unstitched article highlighted with contrasting ivory embroidered daman and statement dupatta.",
    fabric: "Embroidered shirt 3m · Chiffon dupatta 2.5m · Cambric trouser 2.5m",
    price: 14200,
    image: "/images/C.jpeg",
    tags: ["festive"],
    colors: [
      { name: "Midnight Navy", value: "#1B263B" },
      { name: "Cream", value: "#F3EDE2" },
    ],
  },
  {
    id: "zard-bahar",
    name: "Zard Bahar",
    detail: "Ochre mustard · floral threadwork",
    description:
      "Warm ochre mustard suit traced with delicate tonal embroidery and a matching bordered dupatta.",
    fabric: "Lawn shirt 3m · Embroidered dupatta 2.5m · Dyed trouser 2.5m",
    price: 9500,
    image: "/images/D.jpeg",
    tags: ["unstitched", "new"],
    colors: [
      { name: "Ochre Mustard", value: "#B58932" },
      { name: "Sand", value: "#D8C7AC" },
    ],
  },
  {
    id: "gul-e-anaar",
    name: "Gul-e-Anaar",
    detail: "Ivory & crimson · botanical print & lace",
    description:
      "Soft ivory base layered with crimson floral artistry and a vibrant contrasting rose dupatta.",
    fabric: "Printed & embroidered shirt 3m · Chiffon dupatta 2.5m · Trouser 2.5m",
    price: 8800,
    image: "/images/E.jpeg",
    tags: ["unstitched", "new"],
    colors: [
      { name: "Ivory", value: "#EFE8DA" },
      { name: "Crimson Rose", value: "#A8384B" },
    ],
  },
  {
    id: "banafsha-mist",
    name: "Banafsha Mist",
    detail: "Dusty lilac · tonal chikankari edit",
    description:
      "Understated dusty lilac suit featuring delicate tonal embroidery across the front and sleeves.",
    fabric: "Embroidered lawn shirt 3m · Soft dupatta 2.5m · Trouser 2.5m",
    price: 9200,
    image: "/images/F.jpeg",
    tags: ["unstitched"],
    colors: [
      { name: "Dusty Lilac", value: "#8C7589" },
      { name: "Mauve", value: "#A58D9E" },
    ],
  },
  {
    id: "mehrunnisa-dupatta",
    name: "Mehrunnisa Edit",
    detail: "Rosewood pink · navy contrast dupatta",
    description:
      "Graceful rosewood shirt paired with a deep midnight blue embroidered dupatta for a classic two-tone contrast.",
    fabric: "Embroidered shirt 3m · Contrast dupatta 2.5m · Trouser 2.5m",
    price: 10800,
    image: "/images/G.jpeg",
    tags: ["unstitched", "festive"],
    colors: [
      { name: "Rosewood", value: "#A66A74" },
      { name: "Navy", value: "#1E293B" },
    ],
  },
  {
    id: "syah-zari",
    name: "Syah Zari",
    detail: "Jet black · antique gold border work",
    description:
      "Timeless black unstitched ensemble finished with ornate antique-gold border detailing along the hemline and dupatta.",
    fabric: "Embroidered shirt 3m · Bordered dupatta 2.5m · Trouser 2.5m",
    price: 13500,
    image: "/images/H.jpeg",
    tags: ["festive", "new"],
    colors: [
      { name: "Jet Black", value: "#181818" },
      { name: "Antique Gold", value: "#9A7B4F" },
    ],
  },
  {
    id: "aasmani-saahil",
    name: "Aasmani Saahil",
    detail: "Powder blue · breathable summer weave",
    description:
      "Airy powder-blue ensemble with subtle white threadwork, crafted for effortless daytime elegance.",
    fabric: "Cotton net / lawn shirt 3m · Dupatta 2.5m · Trouser 2.5m",
    price: 8200,
    image: "/images/I.jpeg",
    tags: ["unstitched"],
    colors: [
      { name: "Powder Blue", value: "#A7BDCB" },
      { name: "Ivory", value: "#EFE8DA" },
    ],
  },
  {
    id: "jamuni-rang",
    name: "Jamuni Rang",
    detail: "Berry magenta · festive motif work",
    description:
      "Vibrant berry-magenta unstitched suit enriched with geometric and floral threadwork.",
    fabric: "Embroidered shirt 3m · Organza dupatta 2.5m · Trouser 2.5m",
    price: 11800,
    image: "/images/J.jpeg",
    tags: ["festive"],
    colors: [
      { name: "Berry Magenta", value: "#7D3158" },
      { name: "Champagne", value: "#D9C3A0" },
    ],
  },
  {
    id: "chandni-noor",
    name: "Chandni Noor",
    detail: "Alabaster white · gold zari & lace",
    description:
      "Luminous alabaster white outfit accented with delicate gold zari motifs and a matching sheer dupatta.",
    fabric: "Embroidered shirt 3m · Chiffon dupatta 2.5m · Trouser 2.5m",
    price: 10500,
    image: "/images/K.jpeg",
    tags: ["unstitched", "new"],
    colors: [
      { name: "Alabaster", value: "#F4F0E8" },
      { name: "Champagne", value: "#D9C3A0" },
    ],
  },
  {
    id: "sadaf-ivory",
    name: "Sadaf Ivory",
    detail: "Pearl cream · minimalist neckline edit",
    description:
      "Refined pearl-cream unstitched suit with understated floral embroidery and soft drape.",
    fabric: "Lawn shirt 3m · Printed dupatta 2.5m · Trouser 2.5m",
    price: 7900,
    image: "/images/L.jpeg",
    tags: ["unstitched"],
    colors: [
      { name: "Pearl Cream", value: "#EFE9DD" },
      { name: "Taupe", value: "#9E8F7E" },
    ],
  },
];
export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((item) => item.id === id);
}
export function filterProducts(
  categoryOrTag?: string,
  searchQuery?: string
) {
  return PRODUCTS.filter((item: any) => {
    const matchesCategory =
      !categoryOrTag ||
      categoryOrTag.toLowerCase() === "all" ||
      item.category?.toLowerCase() === categoryOrTag.toLowerCase() ||
      (Array.isArray(item.tags) &&
        item.tags.some(
          (t: string) => t.toLowerCase() === categoryOrTag.toLowerCase()
        ));

    const q = searchQuery?.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name?.toLowerCase().includes(q) ||
      item.id?.toLowerCase().includes(q) ||
      item.fabric?.toLowerCase().includes(q) ||
      item.description?.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });
}