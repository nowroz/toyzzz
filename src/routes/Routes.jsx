import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import PrivateRoute from "./PrivateRoute";
import ToyDetails from "../pages/ToyDetails";
import NotFound from "../pages/NotFound";
import ToyNotFound from "../pages/ToyNotFound";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        loader: () => fetch("/toys.json"),
        Component: Home,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "toy-details/:id",
        loader: () => fetch("/toys.json"),
        element: (
          <PrivateRoute>
            <ToyDetails></ToyDetails>
          </PrivateRoute>
        ),
        errorElement: <ToyNotFound></ToyNotFound>,
      },
      {
        path: "*",
        Component: NotFound,
      },
    ],
  },
]);

export default router;
