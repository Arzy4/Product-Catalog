import { useLoaderData } from "react-router-dom";
import type { ProductLoaderData } from "../types/product";
import ProductFilter from "../components/productFilter";
import ProductBreadcrumb from "../components/productBreadCrumb";
import Navbar from "../components/navbar";

export default function ProductPage() {
  const {
    categories,
    subCategories,
    brands,
    products,
    filters,
    availableSubCategories,
    availableBrands,
  } = useLoaderData() as ProductLoaderData;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* NAVBAR */}
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* PAGE HEADER */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold tracking-widest text-blue-600 uppercase">
            Discover our collection
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Explore Products
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
            Find the right products by category, sub-category, and brand.
          </p>
        </div>

        {/* PRODUCT FILTER */}
        <ProductFilter
          categories={categories}
          subCategories={availableSubCategories}
          brands={availableBrands}
          filters={filters}
        />

        {/* PRODUCT BREADCRUMB */}
        <div className="mt-8">
          <ProductBreadcrumb
            categories={categories}
            subCategories={subCategories}
            brands={brands}
            filters={filters}
          />
        </div>

        {/* PRODUCT LIST HEADER */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-slate-900">
            {filters.category ? "Filtered Products" : "All Products"}
          </h2>

          <p className="text-sm text-slate-500">
            Showing {products.length}{" "}
            {products.length === 1 ? "product" : "products"}
          </p>
        </div>

        {/* PRODUCT LIST */}
        <section className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="sm:flex sm:items-center sm:justify-between md:flex-col md:items-start md:justify-start rounded-lg border border-gray-200 bg-white p-4"
            >
              <h3 className="font-semibold">{product.name}</h3>

              <p className="text-gray-600">
                Rp {product.price.toLocaleString("id-ID")}
              </p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
