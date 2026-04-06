// Concept: Common Refactoring Patterns — Replace Magic Number
// Status: DEMONSTRATION — shows before and after replace magic number pattern
//
// Magic numbers are numeric literals embedded in code with no explanation.
// They make code hard to understand and risky to change.
// Replace them with named constants that communicate their purpose.

// ─── BEFORE: magic numbers scattered in the code ────────────────────────────

function calculateShippingBefore(weight: number, distance: number): number {
  if (weight > 30) {
    throw new Error("Package too heavy");
  }

  let cost = weight * 2.5;

  if (distance > 100) {
    cost = cost * 1.15;
  }

  if (cost < 5) {
    cost = 5;
  }

  return cost;
}

// Questions: What does 30 mean? What is 2.5? Why 1.15? Why 5?

// ─── AFTER: magic numbers replaced with named constants ─────────────────────

const MAX_WEIGHT_KG = 30;
const COST_PER_KG = 2.5;
const LONG_DISTANCE_THRESHOLD_KM = 100;
const LONG_DISTANCE_SURCHARGE_RATE = 1.15;
const MINIMUM_SHIPPING_COST = 5;

export function calculateShipping(weight: number, distance: number): number {
  if (weight > MAX_WEIGHT_KG) {
    throw new Error(`Package exceeds maximum weight of ${MAX_WEIGHT_KG}kg`);
  }

  let cost = weight * COST_PER_KG;

  if (distance > LONG_DISTANCE_THRESHOLD_KM) {
    cost = cost * LONG_DISTANCE_SURCHARGE_RATE;
  }

  if (cost < MINIMUM_SHIPPING_COST) {
    cost = MINIMUM_SHIPPING_COST;
  }

  return cost;
}

// ✅ Every number now has a name that explains its purpose
// ✅ To change any rule (e.g. surcharge rate), change exactly one constant
// ✅ Error messages use constants, so they stay consistent
// ✅ Code reads like a business rule, not a formula
