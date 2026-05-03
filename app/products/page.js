async function getProducts() {
  const res = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

import Link from "next/link";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <div className="bg-white rounded-2xl shadow p-4 flex flex-col cursor-pointer hover:shadow-lg transition">
              <img
                src={product.image}
                alt={product.title}
                className="h-48 object-contain mb-4"
              />

              <h2 className="text-lg font-semibold line-clamp-2">
                {product.title}
              </h2>

              <p className="text-sm text-gray-600 line-clamp-3 mt-2">
                {product.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
