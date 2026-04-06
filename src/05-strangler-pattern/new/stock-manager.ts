// Concept: Strangler Pattern — new component 3/4
// Status: NEW COMPONENT — stock management responsibility extracted
//
// Previously, stock checking and updating was embedded in LegacyOrderProcessor.
// Now it is a standalone component that can be tested and modified independently.

import { OrderItem } from "./order-validator";

export interface StockResult {
  available: boolean;
  reason?: string;
}

export function checkStock(
  items: OrderItem[],
  stockLevels: Record<string, number>
): StockResult {
  for (const item of items) {
    const available = stockLevels[item.name] ?? 0;
    if (available < item.qty) {
      return { available: false, reason: `Insufficient stock for: ${item.name}` };
    }
  }
  return { available: true };
}

export function deductStock(
  items: OrderItem[],
  stockLevels: Record<string, number>
): void {
  for (const item of items) {
    stockLevels[item.name] = (stockLevels[item.name] ?? 0) - item.qty;
  }
}
