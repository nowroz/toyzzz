import { Outlet } from "react-router";
import Navbar from "../components/navbar/Navbar";

const RootLayout = () => {
  return (
    <>
      <header>
        <Navbar></Navbar>
      </header>
    </>
  );
};

export default RootLayout;
