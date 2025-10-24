import { Link } from "react-router";
import toyNotFoundImg from "../assets/toy-not-found.png";

const ToyNotFound = () => {
  return (
    <section className="container mx-auto px-4 py-20 flex flex-col items-center">
      <title>Toyzzz | Toy Not Found</title>
      <img
        className="w-full max-w-sm h-auto mb-4"
        src={toyNotFoundImg}
        alt=""
      />
      <h2 className="text-4xl sm:text-5xl font-bold text-[#343a40] text-center mb-4">
        Toy Not Found!
      </h2>
      <p className="text-lg sm:text-xl text-[#495057] text-center mb-6">
        The toy you are looking for does not exist!
      </p>
      <Link to="/" className="btn bg-[#fb5607] text-white font-bold">
        Go Home
      </Link>
    </section>
  );
};

export default ToyNotFound;
