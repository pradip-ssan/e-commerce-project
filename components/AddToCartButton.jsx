"use client";

import { addToCart } from "@/app/actions";

export default function AddToCartButton({ product }) {
  return (
    <button
      onClick={() => addToCart(product)}
      className="bg-black text-white py-2 px-4 rounded-xl hover:bg-gray-800"
    >
      Add to Cart
    </button>
  );
}
