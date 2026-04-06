// Concept: Strangler Pattern — new component 1/4
// Status: NEW COMPONENT — validation responsibility extracted
//
// In the Strangler Pattern, we extract one responsibility at a time
// from the legacy system into a new, focused component.
// This component handles only order validation.

export interface OrderItem {
  name: string;
  price: number;
  qty: number;
}

export interface ValidationResult {
  valid: boolean;
  reason?: string;
}

export function validateOrder(items: OrderItem[]): ValidationResult {
  if (!items || items.length === 0) {
    return { valid: false, reason: "Order must contain at least one item" };
  }

  for (const item of items) {
    if (!item.name) {
      return { valid: false, reason: "Item is missing a name" };
    }
    if (item.price <= 0) {
      return { valid: false, reason: `Invalid price for item: ${item.name}` };
    }
    if (item.qty <= 0) {
      return { valid: false, reason: `Invalid quantity for item: ${item.name}` };
    }
  }

  return { valid: true };
}
