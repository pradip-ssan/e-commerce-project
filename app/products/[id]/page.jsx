import AddToCartButton from "@/components/AddToCartButton";

async function getProduct(id) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
    cache: "no-store",
  });

  console.log(res);
  if (!res.ok) throw new Error("Failed to fetch product");

  return res.json();
}

export default async function ProductDetails({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-6 grid md:grid-cols-2 gap-8">
        {/* Image */}
        <div className="flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-80 object-contain"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-xl font-semibold mb-6">₹ {product.price}</p>
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
