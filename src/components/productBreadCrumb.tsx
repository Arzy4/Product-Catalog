import type {
  Category,
  SubCategory,
  Brand,
  ProductFilters,
} from "../types/product";

import { House, ChevronRight } from "lucide-react";

interface ProductBreadcrumbProps {
  categories: Category[];
  subCategories: SubCategory[];
  brands: Brand[];
  filters: ProductFilters;
}

export default function ProductBreadcrumb({
  categories,
  subCategories,
  brands,
  filters,
}: ProductBreadcrumbProps) {
  // GET SELECTED CATEGORY
  const selectedCategory = categories.find(
    (category) => category.id === filters.category,
  );

  // GET SELECTED SUB-CATEGORY
  const selectedSubCategory = subCategories.find(
    (subcategory) => subcategory.id === filters.subcategory,
  );

  // GET SELECTED BRAND
  const selectedBrand = brands.find((brand) => brand.id === filters.brand);

  // BUILD BREADCRUMB ITEMS
  const breadcrumbItems = [
    "Products",
    selectedCategory?.name,
    selectedSubCategory?.name,
    selectedBrand?.name,
  ].filter(Boolean);

  return (
    <nav
      className="product-breadcrumb text-sm text-gray-600"
      aria-label="breadcrumb"
    >
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-2">
        {breadcrumbItems.map((item, index) => {
          const isFirstItem = index === 0;
          const isLastItem = index === breadcrumbItems.length - 1;

          return (
            <li key={index} className="flex items-center gap-2">
              {/* BREADCRUMB SEPARATOR */}
              {!isFirstItem && (
                <ChevronRight
                  size={16}
                  className="shrink-0 text-slate-400"
                  aria-hidden="true"
                />
              )}

              {/* BREADCRUMB ITEM */}
              <span
                aria-current={isLastItem ? "page" : undefined}
                className={`flex items-center gap-2 rounded-md px-2 py-1 transition-colors ${
                  isLastItem
                    ? "bg-blue-50 font-semibold text-blue-600"
                    : "font-medium text-slate-500"
                }`}
              >
                {isFirstItem && <House size={16} aria-hidden="true" />}

                {item}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
