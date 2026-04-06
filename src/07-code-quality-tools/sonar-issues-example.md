# SonarQube Issues Example (Educational Simulation)

> This file shows examples of the kinds of issues SonarQube would report for `messy-code.ts`.
> It is intended for lecture use — no real SonarCloud integration is needed.

---

## File Analyzed: `messy-code.ts`

---

### 🔴 Issue #1 — Code Smell: Cognitive Complexity

**Type:** Code Smell  
**Severity:** Major  
**Rule:** `cognitive-complexity`  
**Line:** 17–35  

> Function `proc` has a cognitive complexity of 11. The maximum allowed is 5.

**Why it matters:** High cognitive complexity makes code hard to understand, review, and maintain. SonarQube measures how hard it is to follow the logic flow, counting nested conditions, loops, and boolean operators.

**Fix:** Extract the discount logic into a separate `getDiscountRate()` function (see `cleaned-code.ts`).

---

### 🟠 Issue #2 — Code Smell: Duplicated Code Block

**Type:** Code Smell  
**Severity:** Major  
**Rule:** `no-duplicate-code-block`  
**Lines:** 20–25 and 38–43  

> Lines 20–25 are duplicated at lines 38–43. Consider extracting this logic into a shared function.

**Why it matters:** Duplication means bugs get fixed in one place but not the other. Refactoring to a single source of truth prevents inconsistency.

**Fix:** Extract into `getDiscountRate(discountTier)` — called once.

---

### 🟡 Issue #3 — Code Smell: Magic Number

**Type:** Code Smell  
**Severity:** Minor  
**Rule:** `no-magic-numbers`  
**Lines:** 20, 21, 22, 38, 39, 40, 30, 31  

> Numeric literal `0.1` should be extracted into a named constant.
> Numeric literal `500` should be extracted into a named constant.
> Numeric literal `20` should be extracted into a named constant.

**Why it matters:** Magic numbers have no semantic meaning. Naming them as constants communicates their purpose and makes them easy to update in one place.

**Fix:** `DISCOUNT_TIER_1 = 0.1`, `FREE_SHIPPING_THRESHOLD = 500`, `FREE_SHIPPING_SAVINGS = 20`

---

### 🔵 Issue #4 — Code Smell: Poor Naming

**Type:** Code Smell  
**Severity:** Minor  
**Rule:** `id-length` / `naming-convention`  
**Lines:** 17, 18, 19  

> Variable `x` does not express intent.
> Variable `d` does not express intent.
> Variable `tmp` is a meaningless name.

**Fix:** Rename to `items`, `discountTier`, `subtotal`.

---

### ⚪ Issue #5 — Code Smell: Commented-Out Code

**Type:** Code Smell  
**Severity:** Info  
**Rule:** `commented-out-code`  
**Line:** 32  

> Found commented-out code: `// let extra = fin * 0.05;`

**Why it matters:** Commented-out code creates confusion — is it still needed? When was it disabled? Version control exists to recover old code.

**Fix:** Delete the comment. Recover via `git log` if needed.

---

### 🟠 Issue #6 — Bug Risk: `any` Type Used

**Type:** Bug Risk  
**Severity:** Major  
**Rule:** `no-explicit-any`  
**Line:** 17  

> Parameter `x` has type `any`. This defeats TypeScript's type system.

**Fix:** Define an explicit interface (e.g., `OrderItem[]`) and use it as the parameter type.

---

## PR Review Summary

> If this code were submitted as a PR, a reviewer using the PR checklist would flag:
> - ❌ Poor naming (fails checklist item: "Do names express intent?")
> - ❌ Duplication (fails: "Is there copy-pasted logic?")
> - ❌ Magic numbers (fails: "Are magic numbers named as constants?")
> - ❌ Commented-out code (fails: "Is commented-out code removed?")
> - ❌ `any` type (fails: "Does code use proper TypeScript types?")
>
> All of these issues also appear in the simulated Sonar report in `docs/sonar-sample-report.md`.

---

> **Lecture note:** Show students how these issues map directly to the PR checklist and the Definition of Done. Static analysis automates what reviewers would catch manually — making quality checks faster and more consistent across the team.
