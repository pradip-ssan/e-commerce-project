import mongoose from "mongoose";

const CartItemSchema = new mongoose.Schema({
  productId: String,
  title: String,
  price: Number,
  image: String,
  quantity: { type: Number, default: 1 },
});

const CartSchema = new mongoose.Schema({
  items: [CartItemSchema],
});

export default mongoose.models.Cart || mongoose.model("Cart", CartSchema);
