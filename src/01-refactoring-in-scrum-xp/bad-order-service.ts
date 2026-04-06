// Concept: Refactoring in Scrum and XP
// Status: INTENTIONALLY WEAK — this is the "before" version
//
// This code works correctly but has multiple problems:
// - poor naming (single letters, abbreviations)
// - duplicated discount logic repeated 3 times
// - mixes order processing, discount calculation, email, and logging
// - a single long function that is hard to review in a PR
// - would NOT pass a typical Agile team's Definition of Done

export function proc(o: {
  id: string;
  items: { name: string; price: number; qty: number }[];
  custType: string;
  email: string;
}): number {
  let t = 0;
  for (let i = 0; i < o.items.length; i++) {
    t = t + o.items[i].price * o.items[i].qty;
  }

  let disc = 0;
  if (o.custType === "vip") {
    disc = t * 0.2;
  } else if (o.custType === "member") {
    disc = t * 0.1;
  } else {
    disc = 0;
  }

  let fin = t - disc;

  if (fin > 500) {
    fin = fin - 20;
  }

  // send email
  console.log("Sending email to: " + o.email);
  console.log("Order ID: " + o.id + " Total: " + fin);

  // log order
  console.log("[LOG] order=" + o.id + " amt=" + fin + " type=" + o.custType);

  return fin;
}

// Problem 1: 'proc' does not communicate intent — what does it process?
// Problem 2: 't', 'disc', 'fin', 'i', 'o' are cryptic names
// Problem 3: discount logic is duplicated in other files too (see messy-code.ts)
// Problem 4: email sending, logging, and order calculation are all in one function
// Problem 5: magic numbers (0.2, 0.1, 500, 20) have no explanation
