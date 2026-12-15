import { describe, expect, it } from "vitest";

import { addLine, bagCount, bagSubtotal, formatPKR, setLineQuantity } from "@/lib/bag";
import { filterProducts } from "@/lib/catalog";

const prices: Record<string, number> = { a: 8500, b: 12500 };
const priceOf = (id: string) => prices[id] ?? 0;

describe("inquiry bag", () => {
  it("adds quantities onto the same product and colour, and keeps other colours separate", () => {
    let lines = addLine([], "a", "Ivory");
    lines = addLine(lines, "a", "Ivory");
    lines = addLine(lines, "a", "Sage");
    expect(lines).toEqual([
      { productId: "a", color: "Ivory", quantity: 2 },
      { productId: "a", color: "Sage", quantity: 1 },
    ]);
    expect(bagCount(lines)).toBe(3);
  });

  it("totals price times quantity across lines", () => {
    const lines = addLine(addLine(addLine([], "a", "Ivory"), "a", "Ivory"), "b", "Sage");
    expect(bagSubtotal(lines, priceOf)).toBe(29500);
  });

  it("removes a line when its quantity drops to zero", () => {
    const lines = setLineQuantity(addLine([], "a", "Ivory"), "a", "Ivory", 0);
    expect(lines).toEqual([]);
  });

  it("shows prices in PKR with thousands separators", () => {
    expect(formatPKR(8500)).toBe("PKR 8,500");
  });
});

describe("catalog filters", () => {
  it("shows only articles tagged for the chosen filter", () => {
    expect(filterProducts("all")).toHaveLength(8);
    expect(filterProducts("festive").every((p) => p.tags.includes("festive"))).toBe(true);
    expect(filterProducts("festive").length).toBeGreaterThan(0);
  });
});
