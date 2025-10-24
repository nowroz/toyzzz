import { Outlet, useNavigation } from "react-router";
import Navbar from "../components/navbar/Navbar";
import GlobalSpinner from "../pages/GlobalSpinner";
import { ToastContainer } from "react-toastify";
import Footer from "../components/footer/Footer";

const RootLayout = () => {
  const navigation = useNavigation();

  return (
    <>
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        {navigation.state === "loading" ? (
          <GlobalSpinner></GlobalSpinner>
        ) : (
          <Outlet></Outlet>
        )}
      </main>
      <footer>
        <Footer></Footer>
      </footer>
      <ToastContainer newestOnTop></ToastContainer>
    </>
  );
};

export default RootLayout;
