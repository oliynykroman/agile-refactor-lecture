// Concept: Boy Scout Rule
// Status: BEFORE — code that a developer found when adding a new feature
//
// This code works, but it was left with small quality issues:
// - unclear variable names (u, d, r)
// - inconsistent formatting
// - a comment that explains a bad name instead of fixing the name
// - magic number with no explanation
//
// The developer's task was only to add shipping cost support.
// The Boy Scout Rule says: also fix the small things you notice along the way.

export function calc(u: { name: string; purchases: number }, d: number): number {
  // u is user, d is discount in percent
  let r = u.purchases * (1 - d / 100);

  // apply threshold
  if (r > 1000) {
    r = r - 50; // mystery deduction
  }

  console.log("Processing: " + u.name);
  return r;
}
