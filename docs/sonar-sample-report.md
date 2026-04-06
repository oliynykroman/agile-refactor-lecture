# SonarQube-Style Static Analysis Report (Simulated)

> This is a **simulated** static analysis report for lecture purposes.  
> It illustrates the kind of output that tools like SonarQube, SonarCloud, or CodeClimate produce.  
> No real SonarCloud integration is required to use this file.

---

## Project: agile-code-quality-demo

**Analysis date:** Sprint 3, Day 4  
**Files analyzed:** 24  
**Lines of code:** 612  
**Overall rating:** ⚠️ C (Needs Improvement)

---

## 🔴 Bugs — 2 Issues

| File | Line | Severity | Description |
|------|------|----------|-------------|
| `bad-order-service.ts` | 18 | Major | Potential null dereference: `order.items` may be undefined |
| `messy-code.ts` | 42 | Minor | Unused variable `tmp` assigned but never read |

---

## 🟠 Code Smells — 8 Issues

| File | Line | Type | Description |
|------|------|------|-------------|
| `bad-order-service.ts` | 5–60 | Long Method | Function `processOrder` is 55 lines. Recommended max: 20 |
| `bad-order-service.ts` | 12, 34, 51 | Duplicated Code | Logic for calculating discount is repeated 3 times |
| `messy-code.ts` | 7 | Poor Naming | Variable `x` does not express intent |
| `messy-code.ts` | 9 | Poor Naming | Variable `d` does not express intent |
| `messy-code.ts` | 15 | Magic Number | Literal `0.1` should be a named constant |
| `messy-code.ts` | 22 | Magic Number | Literal `500` should be a named constant |
| `legacy-order-processor.ts` | 1–95 | God Class | Class `LegacyOrderProcessor` handles validation, discounts, stock, and email |
| `before.ts` (08-modularity-soc) | 1–80 | Low Cohesion | Module mixes order logic, invoice generation, and email sending |

---

## 🟡 Security Hotspots — 1 Issue

| File | Line | Severity | Description |
|------|------|----------|-------------|
| `messy-code.ts` | 38 | Low | Consider validating user input before processing |

---

## 🔵 Duplications

**Duplicated lines:** 34 (5.6% of codebase)  
**Duplicated blocks:** 3

| Block | Files |
|-------|-------|
| Discount calculation logic | `bad-order-service.ts` (×3) |
| Order total loop | `before.ts`, `bad-order-service.ts` |
| Email formatting | `before.ts`, `messy-code.ts` |

---

## 📊 Complexity

| File | Cognitive Complexity | Cyclomatic Complexity | Status |
|------|----------------------|-----------------------|--------|
| `bad-order-service.ts` | 18 | 12 | ⚠️ High |
| `legacy-order-processor.ts` | 24 | 16 | 🔴 Very High |
| `messy-code.ts` | 11 | 8 | ⚠️ Medium |
| `improved-order-service.ts` | 4 | 3 | ✅ Low |
| `cleaned-code.ts` | 3 | 2 | ✅ Low |

---

## 📈 Maintainability

| Metric | Value | Target |
|--------|-------|--------|
| Technical Debt | 3h 20min | < 30min per sprint |
| Maintainability Rating | C | A |
| Test Coverage | 42% | > 80% |
| Code Duplication | 5.6% | < 3% |

---

## 💡 Recommendations

1. **Extract methods** in `bad-order-service.ts` — the `processOrder` function should be split into at least 3 smaller functions.
2. **Remove duplication** — the discount logic appears 3 times. Extract it into a shared `calculateDiscount()` function.
3. **Apply Strangler Pattern** to `LegacyOrderProcessor` — begin moving responsibilities into dedicated service classes.
4. **Name variables clearly** — replace single-character names (`x`, `d`, `tmp`) with intention-revealing names.
5. **Replace magic numbers** — constants like `0.1` and `500` should be named (e.g., `DISCOUNT_RATE`, `FREE_SHIPPING_THRESHOLD`).
6. **Increase test coverage** — target at least 80% to support safe refactoring in future sprints.

---

> **Note for lecturers:** This simulated report mirrors what real SonarQube or SonarCloud reports look like. It shows how static analysis tools identify code smells, duplication, complexity, and maintainability issues — connecting automated tooling to the team's Definition of Done and PR review process.
