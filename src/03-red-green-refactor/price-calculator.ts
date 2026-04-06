// Concept: Red → Green → Refactor (TDD)
// Status: IMPLEMENTATION — emerged from tests in price-calculator.test.ts
//
// The Refactor step: the implementation is clean and readable.
// Named constants replace magic numbers.
// calculatePrice is a pure function — easy to test.

export const BASE_PRICE = 100;
export const SENIOR_DISCOUNT = 0.1;
export const STUDENT_DISCOUNT = 0.2;

export type CustomerType = "standard" | "senior" | "student";

// Green step: minimal implementation that passes all tests
// Refactor step: extract constants, clean up conditionals
export function calculatePrice(basePrice: number, customerType: CustomerType): number {
  if (customerType === "senior") return basePrice * (1 - SENIOR_DISCOUNT);
  if (customerType === "student") return basePrice * (1 - STUDENT_DISCOUNT);
  return basePrice;
}
