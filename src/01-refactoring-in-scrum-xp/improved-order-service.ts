// Concept: Refactoring in Scrum and XP
// Status: IMPROVED — this is the "after" version
//
// Same behavior as bad-order-service.ts, but:
// - clear naming that communicates intent
// - responsibilities are separated into focused functions
// - no duplication — discount logic is in one place
// - named constants replace magic numbers
// - would pass a typical Agile team's Definition of Done
//
// DoD connection: This code could be marked "Done" because:
// ✅ Naming is clear and reviewable
// ✅ Functions are small and focused (Single Responsibility)
// ✅ No duplication
// ✅ No magic numbers

// --- Types ---

export interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  customerType: "vip" | "member" | "standard";
  customerEmail: string;
}

// --- Constants ---

const DISCOUNT_RATE_VIP = 0.2;
const DISCOUNT_RATE_MEMBER = 0.1;
const FREE_SHIPPING_THRESHOLD = 500;
const FREE_SHIPPING_DISCOUNT = 20;

// --- Business logic (pure functions — easy to test) ---

export function calculateSubtotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function calculateDiscount(subtotal: number, customerType: Order["customerType"]): number {
  if (customerType === "vip") return subtotal * DISCOUNT_RATE_VIP;
  if (customerType === "member") return subtotal * DISCOUNT_RATE_MEMBER;
  return 0;
}

export function applyShippingDiscount(total: number): number {
  return total > FREE_SHIPPING_THRESHOLD ? total - FREE_SHIPPING_DISCOUNT : total;
}

// --- Side effects (isolated and named) ---

function sendOrderConfirmation(order: Order, finalTotal: number): void {
  console.log(`Sending confirmation to: ${order.customerEmail}`);
  console.log(`Order #${order.id} — Total: ${finalTotal}`);
}

function logOrderProcessed(order: Order, finalTotal: number): void {
  console.log(`[LOG] Order processed | id=${order.id} | total=${finalTotal} | type=${order.customerType}`);
}

// --- Main entry point ---

export function processOrder(order: Order): number {
  const subtotal = calculateSubtotal(order.items);
  const discount = calculateDiscount(subtotal, order.customerType);
  const totalAfterDiscount = subtotal - discount;
  const finalTotal = applyShippingDiscount(totalAfterDiscount);

  sendOrderConfirmation(order, finalTotal);
  logOrderProcessed(order, finalTotal);

  return finalTotal;
}
