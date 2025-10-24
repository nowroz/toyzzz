import { useContext } from "react";
import { FaUserAstronaut } from "react-icons/fa";
import { Link } from "react-router";
import AuthContext from "../../contexts/AuthContext";
import { ThreeDots } from "react-loader-spinner";
import { toast } from "react-toastify";
import { getErrorMessage } from "../../utils/ErrorHandler";

const CurrentUser = () => {
  const { user, isLoading, signOutUser } = useContext(AuthContext);

  const handleLogout = () => {
    signOutUser()
      .then(() => {
        toast.success("Successfully logged out");
      })
      .catch((error) => {
        toast.error(getErrorMessage(error));
      });
  };

  if (isLoading) {
    return <ThreeDots width={80} height={40} color="#ef233c"></ThreeDots>;
  }

  return (
    <div className="flex items-center gap-4">
      <div className="tooltip tooltip-bottom">
        <div className="tooltip-content">
          <div className="text-white text-sm">{user?.displayName ?? ""}</div>
        </div>
        {user?.photoURL ? (
          <img
            className="w-10 h-10 rounded-full border border-gray-400 p-1"
            src={user.photoURL}
            alt=""
          />
        ) : (
          <FaUserAstronaut size={28} color="#403d39"></FaUserAstronaut>
        )}
      </div>
      {user ? (
        <button
          onClick={handleLogout}
          className="btn bg-[#fca311] flex-1 text-white font-bold"
        >
          Logout
        </button>
      ) : (
        <Link
          to="/login"
          className="btn bg-[#ef233c] flex-1 px-8 text-white text-base font-bold"
        >
          Login
        </Link>
      )}
    </div>
  );
};

export default CurrentUser;
