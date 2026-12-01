import { useLoaderData } from "react-router-dom";
import type { ProductData } from "../types/product";

export default function ProductPage() {
  const { products } = useLoaderData() as ProductData;

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold">
        Product Catalog
      </h1>

      <p className="mt-2 text-gray-600">
        Showing {products.length} products
      </p>

      <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <article
            key={product.id}
            className="rounded-lg border border-gray-200 bg-white p-4"
          >
            <h2 className="font-semibold">
              {product.name}
            </h2>

            <p className="mt-2 text-gray-600">
              Rp {product.price.toLocaleString("id-ID")}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}