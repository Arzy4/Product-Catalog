import productData from "../data/products.json";
import type { ProductData } from "../types/product";

export function productLoader(): ProductData {
  return productData;
}