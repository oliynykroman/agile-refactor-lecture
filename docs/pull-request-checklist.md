# Pull Request Review Checklist

> A practical checklist for code reviewers in Agile teams.  
> Use this during PR review to evaluate clean code, refactoring quality, and team standards.

---

## 🔤 Naming

- [ ] Do variable, function, and class names clearly express their intent?
- [ ] Are abbreviations avoided or explained?
- [ ] Could a new team member understand what the code does from the names alone?

## 📏 Function Size and Focus

- [ ] Are functions short and focused on a single responsibility?
- [ ] Is there any function that does too many things and should be extracted?
- [ ] Are nested conditions or loops a sign of too much complexity?

## 🔁 Duplication

- [ ] Is there any copy-pasted logic that should be extracted into a shared function?
- [ ] Are magic numbers used that should be named constants?
- [ ] Are the same patterns repeated across files that could be unified?

## ⚡ Side Effects

- [ ] Do functions have unexpected side effects (modifying global state, I/O in business logic)?
- [ ] Are side effects isolated and clearly named?
- [ ] Could the logic be made more pure and predictable?

## 📖 Readability

- [ ] Can the code be understood in 3–5 minutes by a team member unfamiliar with it?
- [ ] Are comments present where the logic is non-obvious?
- [ ] Is the formatting consistent with the rest of the codebase?

## 🧪 Test Coverage

- [ ] Are tests present for the new or changed behavior?
- [ ] Do the tests cover edge cases (empty input, zero, null, maximum values)?
- [ ] Do tests have clear names that describe what behavior they verify?
- [ ] Were any tests deleted or disabled to make the build pass?

## 🏗️ Architectural Consistency

- [ ] Does the change follow the existing layer structure (domain, data, presentation)?
- [ ] Does the change introduce coupling between layers that should be independent?
- [ ] Is the new code placed in the right module or folder?
- [ ] Does the change violate any established architectural decisions?

---

## ✏️ Reviewer Notes

> Use this section to record any discussion points during the review.  
> Constructive feedback helps the team grow and improves the codebase over time.

---

> **Note for lecturers:** This checklist can be attached to a PR template in GitHub. It reinforces quality standards as a team habit, not a one-person effort. It directly supports the Definition of Done and reflects XP practices like shared code ownership.
