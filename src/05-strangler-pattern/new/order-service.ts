// Concept: Strangler Pattern — new component 4/4 (orchestrator)
// Status: NEW COMPONENT — orchestrates the new system, replaces LegacyOrderProcessor
//
// This is the final piece of the Strangler Pattern.
// The new OrderService coordinates the new focused components.
// The legacy processor is no longer needed for orders passing through here.
//
// Strangler Pattern complete:
// ✅ Order validation → order-validator.ts
// ✅ Discount logic   → discount-service.ts
// ✅ Stock management → stock-manager.ts
// ✅ Orchestration    → this file
//
// The legacy-order-processor.ts can now be retired.

import { validateOrder, OrderItem } from "./order-validator";
import { calculateDiscount, CustomerType } from "./discount-service";
import { checkStock, deductStock } from "./stock-manager";

interface ProcessOrderInput {
  id: string;
  items: OrderItem[];
  customerType: CustomerType;
  customerEmail: string;
  stockLevels: Record<string, number>;
}

interface OrderResult {
  success: boolean;
  total: number;
  message: string;
}

export function processOrder(input: ProcessOrderInput): OrderResult {
  const validation = validateOrder(input.items);
  if (!validation.valid) {
    return { success: false, total: 0, message: validation.reason ?? "Invalid order" };
  }

  const stockCheck = checkStock(input.items, input.stockLevels);
  if (!stockCheck.available) {
    return { success: false, total: 0, message: stockCheck.reason ?? "Stock unavailable" };
  }

  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = calculateDiscount(subtotal, input.customerType);
  const total = subtotal - discount;

  deductStock(input.items, input.stockLevels);

  console.log(`[EMAIL] Confirmation sent to ${input.customerEmail} — Order #${input.id}`);
  console.log(`[LOG] Order #${input.id} completed. Total: ${total}`);

  return { success: true, total, message: "Order processed successfully" };
}
