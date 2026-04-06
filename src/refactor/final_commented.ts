// type CustomerType = 'regular' | 'vip';

// type Product = {
//   name: string;
//   price: number;
// };

// type OrderItem = {
//   product: Product;
//   quantity: number;
// };

// type Order = {
//   customerName: string;
//   customerType: CustomerType;
//   items: OrderItem[];
// };

// const VIP_DISCOUNT_RATE = 0.2;
// const REGULAR_DISCOUNT_RATE = 0.05;
// const FREE_SHIPPING_THRESHOLD = 1000;
// const STANDARD_SHIPPING_COST = 50;

// function calculateTotalPrice(order: Order): number {
//   let totalPrice = 0;

//   for (const item of order.items) {
//     totalPrice += item.product.price * item.quantity;
//   }

//   return totalPrice;
// }

// function calculateDiscount(
//   totalPrice: number,
//   customerType: CustomerType
// ): number {
//   if (customerType === 'vip') {
//     return totalPrice * VIP_DISCOUNT_RATE;
//   }

//   return totalPrice * REGULAR_DISCOUNT_RATE;
// }

// function calculateShipping(finalPrice: number): number {
//   if (finalPrice > FREE_SHIPPING_THRESHOLD) {
//     return 0;
//   }

//   return STANDARD_SHIPPING_COST;
// }

// function printOrderSummary(
//   order: Order,
//   totalPrice: number,
//   discountPrice: number,
//   shipping: number,
//   finalPrice: number
// ): void {
//   console.log('Customer: ' + order.customerName);
//   console.log('Total: ' + totalPrice);
//   console.log('Discount: ' + discountPrice);
//   console.log('Shipping: ' + shipping);
//   console.log('Final total: ' + (finalPrice + shipping));
// }

// function printCustomerMessage(customerType: CustomerType): void {
//   if (customerType === 'vip') {
//     console.log('VIP customer message');
//   } else {
//     console.log('Regular customer message');
//   }
// }

// function processOrder(order: Order): void {
//   const totalPrice = calculateTotalPrice(order);
//   const discountPrice = calculateDiscount(totalPrice, order.customerType);
//   const finalPrice = totalPrice - discountPrice;
//   const shipping = calculateShipping(finalPrice);

//   printOrderSummary(order, totalPrice, discountPrice, shipping, finalPrice);
//   printCustomerMessage(order.customerType);
// }