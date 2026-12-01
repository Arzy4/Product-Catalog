import type { LoaderFunctionArgs } from "react-router-dom";
import productData from "../data/products.json";
import type { ProductLoaderData } from "../types/product";

export function productLoader({
  request,
}: LoaderFunctionArgs): ProductLoaderData {
  const url = new URL(request.url);

  const categoryParam = url.searchParams.get("category") ?? "";
  const subcategoryParam = url.searchParams.get("subcategory") ?? "";
  const brandParam = url.searchParams.get("brand") ?? "";

  const { categories, subCategories, brands, products } = productData;

  // VALIDATE CATEGORY
  const category = categories.some((item) => item.id === categoryParam)
    ? categoryParam
    : "";

  // GET AVAILABLE SUB-CATEGORIES
  const availableSubCategories = subCategories.filter(
    (item) => item.categoryId === category,
  );

  // VALIDATE SUB-CATEGORY
  const subcategory = availableSubCategories.some(
    (item) => item.id === subcategoryParam,
  )
    ? subcategoryParam
    : "";

  // GET AVAILABLE BRANDS
  const availableBrands = brands.filter(
    (item) => item.subCategoryId === subcategory,
  );

  // VALIDATE BRAND
  const brand = availableBrands.some((item) => item.id === brandParam)
    ? brandParam
    : "";

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const productBrand = brands.find((item) => item.id === product.brandId);

    const productSubCategory = subCategories.find(
      (item) => item.id === productBrand?.subCategoryId,
    );

    const matchesCategory =
      !category || productSubCategory?.categoryId === category;

    const matchesSubCategory =
      !subcategory || productBrand?.subCategoryId === subcategory;

    const matchesBrand = !brand || product.brandId === brand;

    return matchesCategory && matchesSubCategory && matchesBrand;
  });

  return {
    ...productData,
    products: filteredProducts,
    filters: {
      category,
      subcategory,
      brand,
    },
    availableSubCategories,
    availableBrands,
  };
}
