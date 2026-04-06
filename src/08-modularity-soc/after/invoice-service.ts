// Concept: Modularity and Separation of Concerns — after/invoice-service.ts
// Status: ARCHITECTURAL — invoice generation only, no email or calculation
//
// This module is responsible only for generating an invoice string.
// It takes an order and a summary as input and returns formatted text.
// It has no knowledge of email, HTTP, or order business rules.

import { Order, OrderSummary } from "./models";

export function generateInvoice(order: Order, summary: OrderSummary): string {
  const itemLines = order.items.map(
    (item) => `  ${item.name} x${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`
  );

  return [
    `INVOICE #${order.id}`,
    `Customer: ${order.customerName}`,
    "---",
    ...itemLines,
    "---",
    `Subtotal: $${summary.subtotal.toFixed(2)}`,
    `Tax (21%): $${summary.tax.toFixed(2)}`,
    `Total: $${summary.total.toFixed(2)}`,
  ].join("\n");
}
