router.post("/products", auth, isAdmin, async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

router.put("/products/:id", auth, isAdmin, async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body);
  res.json(updated);
});

router.delete("/products/:id", auth, isAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});