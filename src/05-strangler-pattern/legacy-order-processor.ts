// Concept: Strangler Pattern
// Status: LEGACY — the original all-in-one order processor
//
// This class handles everything: validation, discounts, stock, email, logging.
// It is the "old system" that will be gradually replaced by new components.
//
// The Strangler Pattern: instead of rewriting this all at once (risky),
// we create new focused components that take over one responsibility at a time.
// The new system "strangles" the old one — see the new/ folder.
//
// In practice: a facade or router gradually delegates to new components
// while this class still handles the parts not yet migrated.

export class LegacyOrderProcessor {
  process(order: {
    id: string;
    items: { name: string; price: number; qty: number }[];
    customer: { type: string; email: string };
    stockLevels: Record<string, number>;
  }): { success: boolean; total: number; message: string } {
    // Validation (mixed in with business logic)
    if (!order.items || order.items.length === 0) {
      return { success: false, total: 0, message: "No items in order" };
    }
    for (const item of order.items) {
      if (!item.name || item.price <= 0 || item.qty <= 0) {
        return { success: false, total: 0, message: `Invalid item: ${item.name}` };
      }
    }

    // Stock check (buried inside the processor)
    for (const item of order.items) {
      const available = order.stockLevels[item.name] ?? 0;
      if (available < item.qty) {
        return { success: false, total: 0, message: `Insufficient stock for ${item.name}` };
      }
    }

    // Discount calculation (duplicated from other parts of the codebase)
    let subtotal = 0;
    for (const item of order.items) {
      subtotal += item.price * item.qty;
    }
    let discount = 0;
    if (order.customer.type === "vip") {
      discount = subtotal * 0.2;
    } else if (order.customer.type === "member") {
      discount = subtotal * 0.1;
    }
    const total = subtotal - discount;

    // Stock update (side effect embedded in calculation)
    for (const item of order.items) {
      order.stockLevels[item.name] -= item.qty;
    }

    // Email notification (infrastructure concern mixed with business logic)
    console.log(`[EMAIL] Sending confirmation to ${order.customer.email}`);
    console.log(`[EMAIL] Order #${order.id} — Total: ${total}`);

    // Logging (another concern mixed in)
    console.log(`[LOG] Order ${order.id} processed. Total: ${total}`);

    return { success: true, total, message: "Order processed successfully" };
  }
}
