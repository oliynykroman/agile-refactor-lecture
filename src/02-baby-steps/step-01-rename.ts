// Concept: Baby Steps — Step 1: Rename
// Status: FIRST IMPROVEMENT — only variable and function names are improved
//
// Starting point: cryptic code that works but is hard to read.
// Step 1 change: rename variables and the function to express intent.
// No logic is changed. This is safe to do in any sprint.
//
// Before this step: proc(), o, t, disc, fin, i
// After this step:  processOrder(), order, subtotal, discount, finalTotal, index

export function processOrder(order: {
  items: { price: number; quantity: number }[];
  customerType: string;
}): number {
  let subtotal = 0;
  for (let index = 0; index < order.items.length; index++) {
    subtotal = subtotal + order.items[index].price * order.items[index].quantity;
  }

  let discount = 0;
  if (order.customerType === "vip") {
    discount = subtotal * 0.2;
  } else if (order.customerType === "member") {
    discount = subtotal * 0.1;
  }

  const finalTotal = subtotal - discount;
  return finalTotal;
}

// ✅ What changed: names only — behavior is identical
// ⏭️  Next step: see step-02-extract-method.ts
