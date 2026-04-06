// Concept: Modularity and Separation of Concerns — after/order-service.ts
// Status: ARCHITECTURAL — pure order calculation, no I/O or formatting
//
// This module is responsible only for order calculation.
// It is a pure function with no side effects — easy to test in isolation.

import { Order, OrderSummary } from "./models";

const TAX_RATE = 0.21;

export function calculateOrder(order: Order): OrderSummary {
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return { subtotal, tax, total };
}
