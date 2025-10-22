import { Outlet, useNavigation } from "react-router";
import Navbar from "../components/navbar/Navbar";
import GlobalSpinner from "../pages/GlobalSpinner";
import { ToastContainer } from "react-toastify";

const RootLayout = () => {
  const navigation = useNavigation();

  return (
    <>
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        {navigation.state === "loading" && <GlobalSpinner></GlobalSpinner>}
        <Outlet></Outlet>
      </main>
      <ToastContainer newestOnTop></ToastContainer>
    </>
  );
};

export default RootLayout;
