const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  stock: Number,
  category: String
});