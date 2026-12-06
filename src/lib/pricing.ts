// Family discount from the site copy: 2 children 10% off, 3 or more 15% off.
export function getFamilyDiscountPercent(childCount: number): number {
  if (childCount >= 3) return 15;
  if (childCount === 2) return 10;
  return 0;
}

export type PriceBreakdown = {
  subtotal: number;
  discountPercent: number;
  discount: number;
  total: number;
};

export function calculatePrice(pricePerChild: number, childCount: number): PriceBreakdown {
  const subtotal = pricePerChild * childCount;
  const discountPercent = getFamilyDiscountPercent(childCount);
  const discount = (subtotal * discountPercent) / 100;
  return { subtotal, discountPercent, discount, total: subtotal - discount };
}

// Always Western digits (the Arabic copy uses them too, e.g. "2027"), and the same
// output on server and browser, so no hydration mismatch. KWD has 3 decimals (fils).
const amountFormat = new Intl.NumberFormat("en", { maximumFractionDigits: 3 });

export function formatAmount(amount: number): string {
  return amountFormat.format(amount);
}
