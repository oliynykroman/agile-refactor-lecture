// Concept: Baby Steps — Step 3: Remove Duplication
// Status: THIRD IMPROVEMENT — eliminate duplication, use modern idioms
//
// Building on step-02-extract-method.ts: discount is already extracted.
// Step 3 changes:
// - replace manual for loop with Array.reduce (removes repeated accumulation pattern)
// - replace magic numbers (0.2, 0.1) with named constants
// - behavior is still identical
//
// After this step, the code is clean, short, and ready for review.

const DISCOUNT_RATE_VIP = 0.2;
const DISCOUNT_RATE_MEMBER = 0.1;

function calculateDiscount(subtotal: number, customerType: string): number {
  if (customerType === "vip") return subtotal * DISCOUNT_RATE_VIP;
  if (customerType === "member") return subtotal * DISCOUNT_RATE_MEMBER;
  return 0;
}

export function processOrder(order: {
  items: { price: number; quantity: number }[];
  customerType: string;
}): number {
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = calculateDiscount(subtotal, order.customerType);
  return subtotal - discount;
}
