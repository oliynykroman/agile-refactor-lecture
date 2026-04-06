// Concept: Strangler Pattern — new component 2/4
// Status: NEW COMPONENT — discount responsibility extracted
//
// Previously, discount logic was buried inside LegacyOrderProcessor
// (and duplicated in other files). Now it has a single dedicated home.

export type CustomerType = "vip" | "member" | "standard";

const DISCOUNT_RATE_VIP = 0.2;
const DISCOUNT_RATE_MEMBER = 0.1;

export function calculateDiscount(subtotal: number, customerType: CustomerType): number {
  if (customerType === "vip") return subtotal * DISCOUNT_RATE_VIP;
  if (customerType === "member") return subtotal * DISCOUNT_RATE_MEMBER;
  return 0;
}
