import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import PrivateRoute from "./PrivateRoute";
import ToyDetails from "../pages/ToyDetails";
import NotFound from "../pages/NotFound";
import ToyNotFound from "../pages/ToyNotFound";
import MyProfile from "../pages/MyProfile";
import ForgotPassword from "../pages/ForgotPassword";
import Blog from "../pages/Blog";
import GlobalSpinner from "../pages/GlobalSpinner";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <NotFound></NotFound>,
    children: [
      {
        index: true,
        loader: () => fetch("/toys.json"),
        Component: Home,
        hydrateFallbackElement: <GlobalSpinner></GlobalSpinner>,
      },
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <MyProfile></MyProfile>
          </PrivateRoute>
        ),
      },
      {
        path: "blog",
        element: (
          <PrivateRoute>
            <Blog></Blog>
          </PrivateRoute>
        ),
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
        hydrateFallbackElement: <GlobalSpinner></GlobalSpinner>,
      },
      {
        path: "forgot-password",
        Component: ForgotPassword,
      },
      {
        path: "*",
        Component: NotFound,
      },
    ],
  },
]);

export default router;
