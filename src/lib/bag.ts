export type BagLine = { productId: string; color: string; quantity: number };

const sameLine = (line: BagLine, productId: string, color: string) =>
  line.productId === productId && line.color === color;

/** Adds to the matching product + colour line, or appends a new line. */
export function addLine(
  lines: BagLine[],
  productId: string,
  color: string,
  quantity = 1,
): BagLine[] {
  if (lines.some((l) => sameLine(l, productId, color))) {
    return lines.map((l) =>
      sameLine(l, productId, color) ? { ...l, quantity: l.quantity + quantity } : l,
    );
  }
  return [...lines, { productId, color, quantity }];
}

/** Sets a line's quantity; zero or less removes the line. */
export function setLineQuantity(
  lines: BagLine[],
  productId: string,
  color: string,
  quantity: number,
): BagLine[] {
  if (quantity <= 0) return lines.filter((l) => !sameLine(l, productId, color));
  return lines.map((l) => (sameLine(l, productId, color) ? { ...l, quantity } : l));
}

export function bagCount(lines: BagLine[]): number {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

export function bagSubtotal(lines: BagLine[], priceOf: (productId: string) => number): number {
  return lines.reduce((sum, l) => sum + priceOf(l.productId) * l.quantity, 0);
}

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString("en-US")}`;
}
