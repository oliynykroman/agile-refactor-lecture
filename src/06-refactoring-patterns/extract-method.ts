// Concept: Common Refactoring Patterns — Extract Method
// Status: DEMONSTRATION — shows before and after extract method pattern
//
// Extract Method: when a block of code inside a function can be grouped
// and named, move it into a separate function.
// This makes the original function shorter and more readable.

// ─── BEFORE: one long function doing multiple things ───────────────────────

function printInvoiceBefore(order: {
  id: string;
  items: { name: string; price: number; quantity: number }[];
  customerName: string;
}): void {
  // Print header
  console.log("=".repeat(40));
  console.log(`Invoice for: ${order.customerName}`);
  console.log(`Order ID: ${order.id}`);
  console.log("=".repeat(40));

  // Print items
  let total = 0;
  for (const item of order.items) {
    const lineTotal = item.price * item.quantity;
    total += lineTotal;
    console.log(`  ${item.name} x${item.quantity} = $${lineTotal}`);
  }

  // Print footer
  console.log("-".repeat(40));
  console.log(`Total: $${total}`);
  console.log("=".repeat(40));
}

// ─── AFTER: extract method applied ─────────────────────────────────────────

function printHeader(customerName: string, orderId: string): void {
  console.log("=".repeat(40));
  console.log(`Invoice for: ${customerName}`);
  console.log(`Order ID: ${orderId}`);
  console.log("=".repeat(40));
}

function printItems(items: { name: string; price: number; quantity: number }[]): number {
  let total = 0;
  for (const item of items) {
    const lineTotal = item.price * item.quantity;
    total += lineTotal;
    console.log(`  ${item.name} x${item.quantity} = $${lineTotal}`);
  }
  return total;
}

function printFooter(total: number): void {
  console.log("-".repeat(40));
  console.log(`Total: $${total}`);
  console.log("=".repeat(40));
}

export function printInvoiceAfter(order: {
  id: string;
  items: { name: string; price: number; quantity: number }[];
  customerName: string;
}): void {
  printHeader(order.customerName, order.id);
  const total = printItems(order.items);
  printFooter(total);
}

// ✅ Each extracted function has one clear purpose
// ✅ The main function now reads like a high-level description of the process
// ✅ Each helper can be tested and reused independently
