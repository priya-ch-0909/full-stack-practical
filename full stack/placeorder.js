const placeOrder = async (req, res) => {
  const { products } = req.body;

  for (let item of products) {
    const product = await Product.findById(item.productId);

    if (!product || product.stock < item.quantity) {
      return res.status(400).send("Out of stock");
    }
  }

  // Deduct stock
  for (let item of products) {
    await Product.findByIdAndUpdate(item.productId, {
      $inc: { stock: -item.quantity }
    });
  }

  const order = await Order.create({
    userId: req.user.id,
    products
  });

  order.totalAmount = await calculateTotal(order._id);
  await order.save();

  res.json(order);
};