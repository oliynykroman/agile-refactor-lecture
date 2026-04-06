// Concept: Code Quality Tools
// Status: INTENTIONALLY MESSY — demonstrates common code quality issues
//
// This file contains issues that static analysis tools (ESLint, SonarQube)
// and code reviewers would flag during a PR review.
// See cleaned-code.ts for the improved version.

// Issues in this file:
// 1. Unclear variable names (x, d, tmp)
// 2. Magic numbers with no explanation
// 3. Long function that does too many things
// 4. Duplication — same discount logic appears twice
// 5. Inconsistent formatting
// 6. Commented-out code left behind
// 7. Unnecessary variable assignment

export function proc(x: any, d: number): any {
  let tmp = 0
  for(let i=0;i<x.length;i++){
  tmp = tmp + x[i].p * x[i].q
}

  // apply discount
  let disc = 0;
  if(d === 1){ disc = tmp * 0.1; }
  else if(d === 2){ disc = tmp * 0.2; }
  else if(d === 3){ disc = tmp * 0.3; }

  let fin = tmp - disc;

  // TODO: remove this later
  // let extra = fin * 0.05;

  if(fin > 500) { fin = fin - 20 }

  // send notification
  console.log('order done: ' + fin)
  console.log('discount was: ' + disc)

  // same discount logic again (copy-pasted from another function)
  let disc2 = 0;
  if(d === 1){ disc2 = tmp * 0.1; }
  else if(d === 2){ disc2 = tmp * 0.2; }
  else if(d === 3){ disc2 = tmp * 0.3; }

  let result = { total: fin, appliedDiscount: disc2 };
  return result
}
