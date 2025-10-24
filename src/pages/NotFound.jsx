import { Link } from "react-router";
import notFoundImg from "../assets/not-found.png";

const NotFound = () => {
  return (
    <section className="container mx-auto px-4 py-20 flex flex-col items-center">
      <title>Toyzzz | Not Found</title>
      <img className="w-full max-w-sm h-auto" src={notFoundImg} alt="" />
      <h2 className="text-4xl sm:text-5xl font-bold text-[#343a40] text-center mb-4">
        Page Not Found!
      </h2>
      <p className="text-lg sm:text-xl text-[#495057] text-center mb-6">
        The page you are looking for does not exist!
      </p>
      <Link to="/" className="btn bg-[#fb5607] text-white font-bold">
        Go Home
      </Link>
    </section>
  );
};

export default NotFound;
