// Concept: Common Refactoring Patterns — Rename Variable
// Status: DEMONSTRATION — shows before and after rename variable pattern
//
// Rename Variable (and Rename Function): replace names that require
// mental decoding with names that express intent clearly.
// This is the safest, lowest-risk refactoring possible.

// ─── BEFORE: cryptic names ──────────────────────────────────────────────────

function calcBefore(
  p: number,
  q: number,
  r: number
): number {
  const x = p * q;
  const y = x * (1 - r);
  return y;
}

// What does p, q, r, x, y mean? You have to guess.

// ─── AFTER: intention-revealing names ───────────────────────────────────────

export function calculateDiscountedTotal(
  unitPrice: number,
  quantity: number,
  discountRate: number
): number {
  const subtotal = unitPrice * quantity;
  const discountedTotal = subtotal * (1 - discountRate);
  return discountedTotal;
}

// ✅ The function name tells you what it computes
// ✅ Parameters describe what values they expect
// ✅ Intermediate variables describe what they represent
// ✅ No comments needed — the names are the documentation

// ─── Another example: boolean variable names ────────────────────────────────

// Before:
function checkBefore(u: { age: number; verified: boolean; sub: boolean }): boolean {
  return u.age >= 18 && u.verified && u.sub;
}

// After:
export function canAccessPremiumContent(user: {
  age: number;
  emailVerified: boolean;
  hasActiveSubscription: boolean;
}): boolean {
  const isAdult = user.age >= 18;
  const isVerified = user.emailVerified;
  const isSubscribed = user.hasActiveSubscription;
  return isAdult && isVerified && isSubscribed;
}
