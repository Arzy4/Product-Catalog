import { createBrowserRouter } from "react-router-dom";
import ProductPage from "../pages/productPage";
import { productLoader } from "../loaders/productLoader";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ProductPage />,
    loader: productLoader,
  },
]);