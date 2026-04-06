# Checkstyle-Like Rules (Educational Reference)

> This document describes common code style rules that automated linting tools enforce.
> In a real project, these would be configured in `.eslintrc` or a similar file.
> Tools like ESLint, Prettier, and TSLint enforce these rules automatically during CI/CD.

---

## 🔤 Naming Rules

| Rule | Bad Example | Good Example |
|------|-------------|--------------|
| No single-character variable names | `let x = 0` | `let subtotal = 0` |
| No cryptic abbreviations | `let disc = 0` | `let discount = 0` |
| Functions should be verbs | `order()` | `processOrder()` |
| Boolean variables should read as predicates | `let verified = true` | `let isVerified = true` |
| Constants should be UPPER_SNAKE_CASE | `const rate = 0.1` | `const DISCOUNT_RATE = 0.1` |

---

## 📏 Function Rules

| Rule | Description |
|------|-------------|
| Max function length | Functions should be no longer than 20–30 lines |
| Single responsibility | Each function should do one thing |
| Max parameters | No more than 3–4 parameters; use an object if more are needed |
| No nested ternaries | Deeply nested ternaries are unreadable |
| No unused parameters | Remove or prefix with `_` if intentional |

---

## 🔁 Duplication Rules

| Rule | Description |
|------|-------------|
| DRY (Don't Repeat Yourself) | Any logic repeated 3+ times should be extracted |
| No magic numbers | All numeric literals should be named constants |
| No copy-pasted blocks | Identify and extract shared logic |

---

## 🎨 Formatting Rules

| Rule | Description |
|------|-------------|
| Consistent indentation | Use 2 or 4 spaces (configured in `.editorconfig`) |
| Consistent quotes | Use single or double quotes consistently |
| Trailing commas | Enforce or ban in function parameters |
| Semicolons | Always required (or always omitted) |
| Max line length | Typically 100–120 characters |
| Blank lines | One blank line between logical blocks |

---

## ❌ Prohibited Patterns

| Pattern | Reason |
|---------|--------|
| `any` type | Defeats TypeScript type checking |
| `console.log` in production modules | Use a proper logger |
| Commented-out code | Remove it — use version control to recover it |
| Empty catch blocks | Swallowed errors cause mysterious failures |
| `var` declarations | Use `const` or `let` instead |

---

## 🛠️ How Tools Enforce These Rules

- **ESLint** — checks naming, formatting, and code patterns on every save or CI run
- **Prettier** — auto-formats code for consistent style
- **TypeScript compiler** — enforces types, catches undefined variables
- **Husky + lint-staged** — runs checks before every `git commit`
- **GitHub Actions CI** — blocks PRs if checks fail

> **Lecture note:** Show students how a single `.eslintrc.json` file, combined with a CI pipeline, acts as an automated code reviewer that enforces the team's Definition of Done for every PR.
