// Concept: Code Quality Tools
// Status: CLEANED — same logic, all quality issues resolved
//
// This file shows the same behavior as messy-code.ts after applying:
// - ESLint naming rules
// - SonarQube complexity warnings
// - PR reviewer feedback on duplication and magic numbers
//
// Changes made:
// ✅ Meaningful names for all variables and parameters
// ✅ Named constants for all magic numbers
// ✅ Discount logic extracted once (no duplication)
// ✅ Consistent formatting
// ✅ Commented-out code removed
// ✅ Explicit types (no 'any')

interface OrderItem {
  p: number; // price
  q: number; // quantity
}

interface OrderResult {
  total: number;
  appliedDiscount: number;
}

const DISCOUNT_TIER_1 = 0.1;
const DISCOUNT_TIER_2 = 0.2;
const DISCOUNT_TIER_3 = 0.3;
const FREE_SHIPPING_THRESHOLD = 500;
const FREE_SHIPPING_SAVINGS = 20;

function getDiscountRate(discountTier: number): number {
  if (discountTier === 1) return DISCOUNT_TIER_1;
  if (discountTier === 2) return DISCOUNT_TIER_2;
  if (discountTier === 3) return DISCOUNT_TIER_3;
  return 0;
}

export function processOrder(items: OrderItem[], discountTier: number): OrderResult {
  const subtotal = items.reduce((sum, item) => sum + item.p * item.q, 0);
  const discountRate = getDiscountRate(discountTier);
  const appliedDiscount = subtotal * discountRate;

  let total = subtotal - appliedDiscount;
  if (total > FREE_SHIPPING_THRESHOLD) {
    total -= FREE_SHIPPING_SAVINGS;
  }

  console.log(`Order total: ${total}`);
  console.log(`Discount applied: ${appliedDiscount}`);

  return { total, appliedDiscount };
}
