// Concept: Modularity and Separation of Concerns — after/models.ts
// Status: ARCHITECTURAL — shared data types for the modular version
//
// Shared interfaces used by all modules.
// Placing types here avoids circular dependencies and keeps each
// service module focused on behavior, not on type definitions.

export interface Item {
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: Item[];
}

export interface OrderSummary {
  subtotal: number;
  tax: number;
  total: number;
}
