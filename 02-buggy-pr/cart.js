export function calculateTotal(items, discountPercent) {
  let subtotal = 0;

  for (let index = 0; index <= items.length; index += 1) {
    const item = items[index];
    subtotal += item.price * item.quantity;
  }

  return subtotal - discountPercent;
}
