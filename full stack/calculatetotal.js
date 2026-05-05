const calculateTotal = async (orderId) => {
  const order = await Order.findById(orderId);

  let total = 0;

  for (let item of order.products) {
    const product = await Product.findById(item.productId);
    total += product.price * item.quantity;
  }

  return total;
};