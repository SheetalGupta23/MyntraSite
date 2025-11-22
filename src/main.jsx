import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./route/App.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Bag from "./components/Bag.jsx";
import { Provider } from "react-redux";
import itemStore from "./store/index.js";
import Wishlist from "./components/Wishlist.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/bag",
    element: <Bag />,
  },
  {
    path: "/wishlist",
    element: <Wishlist />,
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={itemStore}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
