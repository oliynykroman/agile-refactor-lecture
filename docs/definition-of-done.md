# Definition of Done (DoD)

> Sample Definition of Done for educational use in Agile (Scrum/XP) lectures.

This checklist defines when a user story or task is considered **truly complete**.
All items must be checked before a story can be moved to "Done" on the board.

---

## ✅ Code Quality

- [ ] Code has been reviewed by at least one other team member
- [ ] No obvious code smells (long functions, dead code, unclear naming)
- [ ] No duplication introduced (DRY principle respected)
- [ ] Functions and variables use meaningful, intention-revealing names
- [ ] No magic numbers — constants are named and explained
- [ ] Functions are small and do one thing (Single Responsibility)

## ✅ Testing

- [ ] All existing tests pass
- [ ] New tests have been written for the new behavior
- [ ] Edge cases are covered by tests
- [ ] No test was deleted to make the build pass

## ✅ Refactoring

- [ ] Code was left cleaner than found (Boy Scout Rule)
- [ ] No unnecessary complexity introduced
- [ ] No premature abstraction

## ✅ Documentation

- [ ] Inline comments added where logic is non-obvious
- [ ] README updated if behavior, setup, or API changed
- [ ] PR description clearly explains what changed and why

## ✅ Integration

- [ ] Feature branch merged with latest main/develop without conflicts
- [ ] CI pipeline passes (build + tests + lint)
- [ ] No lint or type errors

## ✅ Review

- [ ] PR review comments addressed or discussed
- [ ] Reviewer approved the PR
- [ ] Code is ready to ship to production without further changes

---

> **Note for lecturers:** This DoD connects to XP practices (TDD, refactoring, pair programming) and to Scrum's sprint review readiness. A team's DoD is a living agreement — it grows as the team matures.
