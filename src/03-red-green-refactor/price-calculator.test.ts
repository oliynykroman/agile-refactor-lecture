// Concept: Red → Green → Refactor (TDD)
// Status: TESTS — these tests drive the implementation
//
// TDD cycle demonstrated here:
// 1. RED:    Write a failing test that describes expected behavior
// 2. GREEN:  Write the minimal implementation to make it pass
// 3. REFACTOR: Clean up the code without breaking tests
//
// Run with: npm test

import { calculatePrice, BASE_PRICE } from "./price-calculator";

// --- RED phase: these tests fail before any implementation exists ---
// --- GREEN phase: price-calculator.ts provides the minimal implementation ---
// --- REFACTOR phase: constants and clean conditionals in price-calculator.ts ---

describe("calculatePrice", () => {
  it("returns full price for a standard customer", () => {
    // Red: no implementation yet → this test would fail
    // Green: return basePrice → test passes
    expect(calculatePrice(BASE_PRICE, "standard")).toBe(100);
  });

  it("applies 10% discount for senior customers", () => {
    // Red: no discount logic → this test would fail
    // Green: add senior check → test passes
    expect(calculatePrice(BASE_PRICE, "senior")).toBe(90);
  });

  it("applies 20% discount for student customers", () => {
    // Red: no student discount → this test would fail
    // Green: add student check → test passes
    expect(calculatePrice(BASE_PRICE, "student")).toBe(80);
  });

  it("works with a different base price", () => {
    // Refactor: once tests pass, we can safely rename and restructure
    expect(calculatePrice(200, "senior")).toBe(180);
    expect(calculatePrice(200, "student")).toBe(160);
    expect(calculatePrice(200, "standard")).toBe(200);
  });

  it("returns zero for a base price of zero regardless of customer type", () => {
    // Edge case — good tests cover boundaries
    expect(calculatePrice(0, "standard")).toBe(0);
    expect(calculatePrice(0, "senior")).toBe(0);
    expect(calculatePrice(0, "student")).toBe(0);
  });
});

// Refactor note:
// After the tests are green, we extracted SENIOR_DISCOUNT and STUDENT_DISCOUNT
// as named constants in price-calculator.ts.
// The tests didn't change — they still pass. That's the power of TDD.
