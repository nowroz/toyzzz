import { FaUserAstronaut } from "react-icons/fa";
import { Link } from "react-router";

const CurrentUser = () => {
  return (
    <div className="flex items-center gap-4">
      <FaUserAstronaut size={28} color="#403d39"></FaUserAstronaut>
      <Link
        to="/login"
        className="btn bg-[#ef233c] px-8 text-white text-base font-bold"
      >
        Login
      </Link>
    </div>
  );
};

export default CurrentUser;
