import { createBrowserRouter, Navigate } from "react-router-dom";
import ProductPage from "../pages/productPage";
import { productLoader } from "../loaders/productLoader";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/products" replace />,
  },
  {
    path: "/products",
    element: <ProductPage />,
    loader: productLoader,
  },
]);
