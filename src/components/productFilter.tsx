import { useSearchParams } from "react-router-dom";
import type {
  Category,
  SubCategory,
  Brand,
  ProductFilters,
} from "../types/product";
import { SlidersHorizontal, RotateCcw, ChevronDown } from "lucide-react";

interface ProductFilterProps {
  categories: Category[];
  subCategories: SubCategory[];
  brands: Brand[];
  filters: ProductFilters;
}

export default function ProductFilter({
  categories,
  subCategories,
  brands,
  filters,
}: ProductFilterProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  // HANDLE CATEGORY CHANGE
  function handleCategoryChange(value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("category", value);
    } else {
      params.delete("category");
    }

    params.delete("subcategory");
    params.delete("brand");

    setSearchParams(params);
  }

  // HANDLE SUB-CATEGORY CHANGE
  function handleSubCategoryChange(value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("subcategory", value);
    } else {
      params.delete("subcategory");
    }

    params.delete("brand");

    setSearchParams(params);
  }

  // HANDLE BRAND CHANGE
  function handleBrandChange(value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("brand", value);
    } else {
      params.delete("brand");
    }

    setSearchParams(params);
  }

  // HANDLE RESET FILTER
  function handleResetFilter() {
    setSearchParams({});
  }

  // SHARED SELECT STYLING
  const selectClassName =
    "w-full appearance-none rounded-lg border border-slate-200 " +
    "bg-white px-4 py-3 pr-10 text-sm text-slate-700 " +
    "outline-none transition-colors cursor-pointer " +
    "hover:border-slate-400 " +
    "focus:border-blue-500 focus:ring-2 focus:ring-blue-100 " +
    "disabled:cursor-not-allowed disabled:bg-slate-100 " +
    "disabled:text-slate-400 disabled:hover:border-slate-200";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      {/* FILTER HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <SlidersHorizontal size={22} aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Filter Products
            </h2>

            <p className="mt-0.5 text-sm text-slate-500">
              Refine your product search.
            </p>
          </div>
        </div>

        {/* RESET FILTER */}
        <button
          type="button"
          onClick={handleResetFilter}
          className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <RotateCcw size={16} aria-hidden="true" />
          Reset Filter
        </button>
      </div>

      {/* DIVIDER */}
      <div className="my-5 border-t border-slate-100" />

      {/* FILTER DROPDOWNS */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {/* CATEGORY */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="category"
            className="text-sm font-medium text-slate-700"
          >
            Category
          </label>

          <div className="relative">
            <select
              id="category"
              name="category"
              value={filters.category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className={selectClassName}
            >
              <option value="">Select Category</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            <ChevronDown
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>

        {/* SUB-CATEGORY */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="subcategory"
            className="text-sm font-medium text-slate-700"
          >
            Sub-Category
          </label>

          <div className="relative">
            <select
              id="subcategory"
              name="subcategory"
              value={filters.subcategory}
              onChange={(e) => handleSubCategoryChange(e.target.value)}
              disabled={!filters.category}
              className={selectClassName}
            >
              <option value="">Select Sub-Category</option>

              {subCategories.map((subcategory) => (
                <option key={subcategory.id} value={subcategory.id}>
                  {subcategory.name}
                </option>
              ))}
            </select>

            <ChevronDown
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>

        {/* BRAND */}
        <div className="flex flex-col gap-2">
          <label htmlFor="brand" className="text-sm font-medium text-slate-700">
            Brand
          </label>

          <div className="relative">
            <select
              id="brand"
              name="brand"
              value={filters.brand}
              onChange={(e) => handleBrandChange(e.target.value)}
              disabled={!filters.subcategory}
              className={selectClassName}
            >
              <option value="">Select Brand</option>

              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>

            <ChevronDown
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
