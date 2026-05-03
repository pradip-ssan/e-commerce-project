"use server";

import { connectDB } from "@/lib/db";
import Cart from "./models/Cart";
import { revalidatePath } from "next/cache";

export async function addToCart(product) {
  await connectDB();

  let cart = await Cart.findOne();

  if (!cart) {
    cart = await Cart.create({ items: [] });
  }

  const existingItem = cart.items.find(
    (item) => item.productId === product.id.toString(),
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.items.push({
      productId: product.id.toString(),
      title: product.title,
      price: product.price,
      image: product.image,
    });
  }

  await cart.save();

  revalidatePath("/cart");
}

export async function removeFromCart(productId) {
  await connectDB();

  const cart = await Cart.findOne();

  if (!cart) return;

  cart.items = cart.items.filter((item) => item.productId !== productId);

  await cart.save();

  revalidatePath("/cart");
}
