# Agile Code Quality Demo

> A TypeScript lecture repository for university students studying Agile development practices, refactoring, TDD, code quality tools, modularity, and architecture.

---

## Purpose

This repository supports a university lecture on **Agile-oriented code quality and architecture**. It contains small, readable TypeScript examples that demonstrate:

- How refactoring fits into team-based Agile development
- Why clean code is a continuous process, not a one-time action
- How TDD supports safe refactoring
- How to refactor in small, safe steps
- How to improve code without changing its behavior
- How legacy code can be replaced gradually (Strangler Pattern)
- How common refactoring patterns work in practice
- How tools help maintain code quality
- How modularity, layered architecture, and MVC improve maintainability

---

## 📋 Lecture Map

| Slide | Topic | Folder |
|-------|-------|--------|
| Slide 5 | Refactoring in Agile Teams (Scrum/XP) | `src/01-refactoring-in-scrum-xp/` |
| Slide 6 | Safe Incremental Changes (Baby Steps) | `src/02-baby-steps/` |
| Slide 7 | TDD and Red → Green → Refactor | `src/03-red-green-refactor/` |
| Slide 8 | Boy Scout Rule | `src/04-boy-scout-rule/` |
| Slide 9 | Legacy Replacement (Strangler Pattern) | `src/05-strangler-pattern/` |
| Slide 10 | Common Refactoring Patterns | `src/06-refactoring-patterns/` |
| Slide 11 | Code Quality Tools | `src/07-code-quality-tools/` |
| Slide 12 | Modularity and Separation of Concerns | `src/08-modularity-soc/` |
| Slide 13 | Layered Architecture | `src/09-layered-architecture/` |
| Slide 14 | MVC Pattern | `src/10-mvc/` |

---

## 📁 Repository Structure

```
agile-code-quality-demo/
├── README.md
├── EXPLANATION.md
├── package.json
├── tsconfig.json
├── docs/
│   ├── definition-of-done.md
│   ├── pull-request-checklist.md
│   └── sonar-sample-report.md
└── src/
    ├── 01-refactoring-in-scrum-xp/
    │   ├── bad-order-service.ts
    │   └── improved-order-service.ts
    ├── 02-baby-steps/
    │   ├── step-01-rename.ts
    │   ├── step-02-extract-method.ts
    │   └── step-03-remove-duplication.ts
    ├── 03-red-green-refactor/
    │   ├── price-calculator.ts
    │   └── price-calculator.test.ts
    ├── 04-boy-scout-rule/
    │   ├── before.ts
    │   └── after.ts
    ├── 05-strangler-pattern/
    │   ├── legacy-order-processor.ts
    │   └── new/
    │       ├── order-validator.ts
    │       ├── discount-service.ts
    │       ├── stock-manager.ts
    │       └── order-service.ts
    ├── 06-refactoring-patterns/
    │   ├── extract-method.ts
    │   ├── rename-variable.ts
    │   ├── replace-magic-number.ts
    │   └── replace-conditional-with-polymorphism.ts
    ├── 07-code-quality-tools/
    │   ├── messy-code.ts
    │   ├── cleaned-code.ts
    │   ├── checkstyle-like-rules.md
    │   └── sonar-issues-example.md
    ├── 08-modularity-soc/
    │   ├── before.ts
    │   └── after/
    │       ├── models.ts
    │       ├── order-service.ts
    │       ├── email-service.ts
    │       └── invoice-service.ts
    ├── 09-layered-architecture/
    │   ├── domain/
    │   │   ├── user.ts
    │   │   └── user-service.ts
    │   ├── data/
    │   │   └── user-repository.ts
    │   └── presentation/
    │       └── user-controller.ts
    └── 10-mvc/
        ├── model.ts
        ├── view.ts
        ├── controller.ts
        └── app.ts
```

---

## 🚀 How to Run

### Install dependencies

```bash
npm install
```

### Type-check all examples

```bash
npm run check
```

### Run the MVC demo

```bash
npm start
```

### Run TDD tests

```bash
npm test
```

---

## 🖥️ Using in Lectures

This repository is designed to be used in three ways:

### 1. GitHub (in browser)
Open [github.com](https://github.com) and browse files directly.
Use the file tree to navigate between examples.

### 2. github.dev or vscode.dev (zero install)
Press `.` on any GitHub repository page to open it in **github.dev** — a full VS Code experience in the browser.
Students can browse, read, and follow along with no setup required.

### 3. Local VS Code
Clone the repository and open it locally:
```bash
git clone https://github.com/oliynykroman/agile-refactoring-and-architecture-demo.git
cd agile-refactoring-and-architecture-demo
npm install
code .
```

---

## 📚 Topics Covered

### Refactoring in Agile Teams
→ `src/01-refactoring-in-scrum-xp/`
Shows how bad code and improved code differ, and why refactoring is part of Definition of Done.

### Safe Incremental Changes
→ `src/02-baby-steps/`
Three files showing step-by-step, low-risk refactoring: rename → extract method → remove duplication.

### TDD and Red → Green → Refactor
→ `src/03-red-green-refactor/`
A minimal price calculator built with the TDD cycle. Tests drive implementation.

### Boy Scout Rule
→ `src/04-boy-scout-rule/`
A before/after showing how a developer can slightly improve code when passing through it.

### Legacy Replacement Strategy
→ `src/05-strangler-pattern/`
A legacy all-in-one processor gradually replaced by smaller, focused components.

### Common Refactoring Patterns
→ `src/06-refactoring-patterns/`
Four focused examples: extract method, rename variable, replace magic number, replace conditional with polymorphism.

### Code Quality Tools
→ `src/07-code-quality-tools/`
Messy vs. clean code, plus markdown explaining what linters and static analysis tools catch.

### Modularity and Architecture
→ `src/08-modularity-soc/` → `src/09-layered-architecture/` → `src/10-mvc/`
From a single-file mess to proper separation of concerns, then layered architecture, then MVC.

---

## 📄 Supporting Documents

| File | Purpose |
|------|---------|
| `docs/definition-of-done.md` | Sample DoD for Scrum/XP quality gates |
| `docs/pull-request-checklist.md` | PR review checklist for clean code |
| `docs/sonar-sample-report.md` | Simulated static analysis report |
| `EXPLANATION.md` | Per-folder lecture explanations |
