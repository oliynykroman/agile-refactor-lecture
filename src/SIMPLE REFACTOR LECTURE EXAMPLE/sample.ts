// Demo example for refactoring lecture
// Intentionally contains code smells for step-by-step improvement

type CustomerType = 'regular' | 'vip';

type Product = {
  name: string;
  pRice: number;
};

type OrderItem = {
  product: Product;
  quantity: number;
};

type Order = {
  customerName: string;
  customerType: CustomerType;
  items: OrderItem[];
};

function processOrder(order: Order): void {
  let total_price = 0;

  for (const item of order.items) {
    total_price += item.product.pRice * item.quantity;
  }

  let disount_price = 0;

  if (order.customerType === 'vip') {
    disount_price = total_price * 0.2;
  } else {
    disount_price = total_price * 0.05;
  }

  const final_price = total_price - disount_price;

  let shipping = 0;

  if (final_price > 1000) {
    shipping = 0;
  } else {
    shipping = 50;
  }

  console.log('Customer: ' + order.customerName);
  console.log('Total: ' + total_price);
  console.log('Discount: ' + disount_price);
  console.log('Shipping: ' + shipping);
  console.log('Final total: ' + (final_price + shipping));

  if (order.customerType === 'vip') {
    console.log('VIP customer message');
  } else {
    console.log('Regular customer message');
  }
}

const order: Order = {
  customerName: 'Olena',
  customerType: 'vip',
  items: [
    {
      product: { name: 'Laptop', pRice: 1200 },
      quantity: 1,
    },
    {
      product: { name: 'Mouse', pRice: 25 },
      quantity: 2,
    },
  ],
};

processOrder(order);