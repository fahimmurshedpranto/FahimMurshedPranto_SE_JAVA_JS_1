import App from "@/App";
import Dashboard from "@/components/Modules/Dashboard/Dashboard";
import PrivateRoute from "@/components/PrivateRoute/PrivateRoute";
import About from "@/pages/About";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Products from "@/pages/Products";
import Registration from "@/pages/Registration";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    Component: App,
    path: "/",
    children: [
      {
        Component: Home,
        index: true,
      },
      {
        Component: About,
        path: "about",
      },
      {
        Component: Products,
        path: "products",
      },
      {
        Component: () => (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
        path: "dashboard",
      },
    ],
  },
  {
    Component: Login,
    path: "/login",
  },
  {
    Component: Registration,
    path: "/registration",
  },
]);
