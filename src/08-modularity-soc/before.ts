// Concept: Modularity and Separation of Concerns
// Status: INTENTIONALLY WEAK — everything in one file
//
// This file places order calculation, invoice generation, and email sending
// all in one place. This is the "before" version.
//
// Problems:
// - Changing invoice formatting requires touching order logic
// - Changing email content requires understanding the entire file
// - Cannot test email sending without running the whole order flow
// - Cannot reuse invoice logic elsewhere

interface Item {
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: Item[];
}

export function handleOrder(order: Order): void {
  // Order calculation
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.21;
  const total = subtotal + tax;

  console.log(`Order #${order.id} for ${order.customerName}`);
  console.log(`Subtotal: $${subtotal.toFixed(2)}`);
  console.log(`Tax (21%): $${tax.toFixed(2)}`);
  console.log(`Total: $${total.toFixed(2)}`);

  // Invoice generation (mixed in with order logic)
  const invoiceLines = order.items.map(
    (item) => `  ${item.name} x${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`
  );
  const invoice = [
    `INVOICE #${order.id}`,
    `Customer: ${order.customerName}`,
    "---",
    ...invoiceLines,
    "---",
    `Total: $${total.toFixed(2)}`,
  ].join("\n");

  console.log("\n" + invoice);

  // Email sending (infrastructure mixed with business logic)
  const emailBody = `Dear ${order.customerName},\n\nThank you for your order #${order.id}.\n\n${invoice}`;
  console.log(`\n[EMAIL] To: ${order.customerEmail}`);
  console.log(`[EMAIL] Subject: Order Confirmation #${order.id}`);
  console.log(`[EMAIL] Body:\n${emailBody}`);
}
