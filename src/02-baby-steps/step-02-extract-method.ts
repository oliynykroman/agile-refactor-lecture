// Concept: Baby Steps — Step 2: Extract Method
// Status: SECOND IMPROVEMENT — extract helper function
//
// Building on step-01-rename.ts: names are already improved.
// Step 2 change: extract the discount calculation into its own function.
// This makes the main function shorter and the discount logic reusable.
// One small, safe extraction — no behavior change.

function calculateDiscount(subtotal: number, customerType: string): number {
  if (customerType === "vip") return subtotal * 0.2;
  if (customerType === "member") return subtotal * 0.1;
  return 0;
}

export function processOrder(order: {
  items: { price: number; quantity: number }[];
  customerType: string;
}): number {
  let subtotal = 0;
  for (let index = 0; index < order.items.length; index++) {
    subtotal = subtotal + order.items[index].price * order.items[index].quantity;
  }

  const discount = calculateDiscount(subtotal, order.customerType);
  const finalTotal = subtotal - discount;
  return finalTotal;
}

// ✅ What changed: extracted calculateDiscount() — behavior is identical
// ✅ Now discount logic exists in exactly one place and is independently testable
// ⏭️  Next step: see step-03-remove-duplication.ts
