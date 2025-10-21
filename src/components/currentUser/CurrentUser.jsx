import { FaUserAstronaut } from "react-icons/fa";

const CurrentUser = () => {
  return (
    <div className="flex items-center gap-4">
      <FaUserAstronaut size={28} color="#f72585"></FaUserAstronaut>
      <button className="btn bg-primary px-8 text-primary-content text-base font-bold">
        Login
      </button>
    </div>
  );
};

export default CurrentUser;
