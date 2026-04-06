# EXPLANATION.md — Lecture Support Guide

This file explains what each folder demonstrates and why it matters for Agile development.

---

## 01 — Refactoring in Scrum and XP
**Folder:** `src/01-refactoring-in-scrum-xp/`

**Problem demonstrated:**  
The `bad-order-service.ts` file works correctly but mixes multiple responsibilities, contains duplication, and uses poor naming. It would be hard to review in a PR or hand off to a teammate.

**Improvement shown:**  
`improved-order-service.ts` preserves the same behavior but separates concerns, improves naming, and removes duplication. It reflects code that would pass a team's Definition of Done.

**Why it matters in Agile:**  
In Scrum, the Definition of Done (DoD) often includes code quality criteria. In XP, refactoring is a first-class engineering practice. Clean code allows teams to move faster in future sprints, reduces technical debt, and makes PR reviews more meaningful and efficient.

---

## 02 — Baby Steps
**Folder:** `src/02-baby-steps/`

**Problem demonstrated:**  
Developers sometimes avoid refactoring because they fear breaking things. Large rewrites are risky.

**Improvement shown:**  
Three files show the same example improved one step at a time:
1. `step-01-rename.ts` — rename unclear variables to meaningful names
2. `step-02-extract-method.ts` — extract a reusable helper function
3. `step-03-remove-duplication.ts` — eliminate repeated logic

Each step is small, safe, and independently reviewable.

**Why it matters in Agile:**  
Small, incremental steps reduce risk and allow continuous integration. Each baby step can be committed and tested independently. This aligns with the Agile principle of delivering small, working increments.

---

## 03 — Red → Green → Refactor
**Folder:** `src/03-red-green-refactor/`

**Problem demonstrated:**  
Writing implementation before tests leads to code that works but is untested and hard to change safely.

**Improvement shown:**  
`price-calculator.test.ts` demonstrates the TDD cycle: write a failing test (Red), write minimal code to pass it (Green), then improve the code structure (Refactor). The implementation in `price-calculator.ts` emerges from the tests.

**Why it matters in Agile:**  
TDD is a core XP practice. It gives developers confidence when refactoring because tests catch regressions immediately. It also clarifies requirements before coding begins, reducing misunderstandings within the team.

---

## 04 — Boy Scout Rule
**Folder:** `src/04-boy-scout-rule/`

**Problem demonstrated:**  
Developers often avoid improving code they didn't write, leading to gradual degradation of the codebase over sprints.

**Improvement shown:**  
`before.ts` shows code with unclear names and minor style issues. `after.ts` shows the same logic with small, focused improvements: better variable names, cleaner formatting, slightly better structure. The behavior is identical.

**Why it matters in Agile:**  
The Boy Scout Rule — "leave the code cleaner than you found it" — is a team practice that prevents codebase decay. Applied consistently across a Scrum team, it creates a culture of continuous improvement without requiring dedicated refactoring sprints.

---

## 05 — Strangler Pattern
**Folder:** `src/05-strangler-pattern/`

**Problem demonstrated:**  
Legacy code is often a large all-in-one class that cannot be safely rewritten at once.

**Improvement shown:**  
`legacy-order-processor.ts` is a monolithic class. The `new/` folder introduces smaller, focused components that gradually take over responsibilities: `order-validator.ts`, `discount-service.ts`, `stock-manager.ts`, and `order-service.ts`. The new system "strangles" the old one step by step.

**Why it matters in Agile:**  
The Strangler Pattern allows teams to modernize legacy systems incrementally, within sprints, without stopping feature delivery. Each new component can be shipped, tested, and deployed independently. This reduces risk and keeps the system always in a releasable state.

---

## 06 — Common Refactoring Patterns
**Folder:** `src/06-refactoring-patterns/`

**Problem demonstrated:**  
Developers may know that refactoring is good but don't know the specific patterns to apply.

**Improvement shown:**  
Four compact examples, each illustrating one named refactoring pattern:
- `extract-method.ts` — move logic into a named helper function
- `rename-variable.ts` — replace cryptic names with intention-revealing names
- `replace-magic-number.ts` — replace hardcoded values with named constants
- `replace-conditional-with-polymorphism.ts` — replace type-checking conditionals with polymorphic classes

**Why it matters in Agile:**  
Named refactoring patterns give teams a shared vocabulary. Developers can say "let's extract a method here" or "this needs a rename refactoring" in reviews. This improves communication and makes the Definition of Done easier to evaluate consistently.

---

## 07 — Code Quality Tools
**Folder:** `src/07-code-quality-tools/`

**Problem demonstrated:**  
Poor code style, long functions, and duplication accumulate silently until they become serious problems.

**Improvement shown:**  
`messy-code.ts` shows common violations. `cleaned-code.ts` resolves them. The markdown files explain what automated tools catch: linting rules, static analysis, PR review, and CI/CD quality gates.

**Why it matters in Agile:**  
Code quality tools act as automated team members. ESLint, SonarQube, and CI pipelines enforce quality gates so that every PR meets minimum standards. This reduces the review burden on developers and supports the team's Definition of Done.

---

## 08 — Modularity and Separation of Concerns
**Folder:** `src/08-modularity-soc/`

**Problem demonstrated:**  
Placing all logic in a single file makes code hard to test, extend, or modify in isolation.

**Improvement shown:**  
`before.ts` puts order calculation, invoice generation, and email sending all in one place. The `after/` folder splits these into separate modules: `models.ts`, `order-service.ts`, `email-service.ts`, `invoice-service.ts`. Each module has one responsibility.

**Why it matters in Agile:**  
Modular code is easier to assign to different team members, test independently, and release separately. Separation of concerns makes each component small enough to reason about and review in a single PR. This directly supports team velocity in Scrum.

---

## 09 — Layered Architecture
**Folder:** `src/09-layered-architecture/`

**Problem demonstrated:**  
Without clear layer boundaries, business logic, data access, and presentation logic become entangled, making changes risky.

**Improvement shown:**  
Three layers: `domain/` (business rules), `data/` (storage access), `presentation/` (controller). Dependencies flow one way: presentation → domain, data → domain. No web framework is needed to demonstrate this pattern.

**Why it matters in Agile:**  
Layered architecture allows different team members to work on different layers simultaneously. A backend developer can update the data layer while a frontend developer updates the presentation layer without conflicts. Clear boundaries also make unit testing each layer straightforward.

---

## 10 — MVC Pattern
**Folder:** `src/10-mvc/`

**Problem demonstrated:**  
Without structure, user interaction logic, data management, and display logic become tangled.

**Improvement shown:**  
A minimal MVC example with `model.ts` (data), `view.ts` (display), `controller.ts` (coordination), and `app.ts` (wiring). Each component has one clear role.

**Why it matters in Agile:**  
MVC is a widely-used pattern that gives teams a shared mental model for structuring applications. New team members can quickly locate where to make a change. It also makes code more testable — models and controllers can be tested independently of the view.
