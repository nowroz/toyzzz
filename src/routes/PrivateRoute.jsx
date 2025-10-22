import { useContext } from "react";
import AuthContext from "../contexts/AuthContext";
import { Navigate } from "react-router";
import GlobalSpinner from "../pages/GlobalSpinner";

const PrivateRoute = ({ children }) => {
  const { user, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return <GlobalSpinner></GlobalSpinner>;
  }

  if (user) {
    return children;
  }

  return <Navigate to="/login"></Navigate>;
};

export default PrivateRoute;
