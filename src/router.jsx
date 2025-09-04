import React, { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";

// 👇 Explicit .jsx extensions avoid “failed to fetch dynamically imported module”
const App = lazy(() => import("./App.jsx"));
const Home = lazy(() => import("./pages/Home.jsx"));
const ProductDetail = lazy(() => import("./pages/ProductDetail.jsx"));
const CartPage = lazy(() => import("./pages/CartPage.jsx"));
const Checkout = lazy(() => import("./pages/Checkout.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // 👇 This ensures React Router shows a proper error screen instead of crashing
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "product/:id", element: <ProductDetail /> },
      { path: "cart", element: <CartPage /> },
      { path: "checkout", element: <Checkout /> },
      // optional: child catch-all (errorElement already covers most cases)
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
