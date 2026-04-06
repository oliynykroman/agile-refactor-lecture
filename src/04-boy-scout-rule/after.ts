// Concept: Boy Scout Rule
// Status: AFTER — small improvements made while adding shipping cost support
//
// The developer's task: add shipping cost to the total.
// While here, they also applied the Boy Scout Rule:
// - renamed cryptic parameters (u → user, d → discountPercent, r → total)
// - removed the misleading comment about 'u' — the name now speaks for itself
// - named the magic number 50 as LOYALTY_BONUS_DEDUCTION
// - named the threshold 1000 as LOYALTY_THRESHOLD
//
// Behavior is preserved. Shipping support is the new feature.
// No full rewrite — just "leave it cleaner than you found it."

const LOYALTY_THRESHOLD = 1000;
const LOYALTY_BONUS_DEDUCTION = 50;
const SHIPPING_COST = 15;

export function calculateUserTotal(
  user: { name: string; purchases: number },
  discountPercent: number
): number {
  let total = user.purchases * (1 - discountPercent / 100);

  if (total > LOYALTY_THRESHOLD) {
    total = total - LOYALTY_BONUS_DEDUCTION;
  }

  total = total + SHIPPING_COST;

  console.log(`Processing order for: ${user.name}`);
  return total;
}

// ✅ Boy Scout Rule applied:
//    - renamed: u → user, d → discountPercent, r → total
//    - named constants: LOYALTY_THRESHOLD, LOYALTY_BONUS_DEDUCTION, SHIPPING_COST
//    - removed misleading comment
// ✅ New feature: SHIPPING_COST added
// ✅ Behavior of original logic: unchanged
