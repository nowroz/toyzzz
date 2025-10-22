import { useContext } from "react";
import { FaUserAstronaut } from "react-icons/fa";
import { Link } from "react-router";
import AuthContext from "../../contexts/AuthContext";

const CurrentUser = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const handleLogout = () => {
    signOutUser()
      .then(() => {
        alert("Successfully logged out.");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className="flex items-center gap-4">
      {user && user.email}
      {user?.photoURL ? (
        <img src={user.photoURL} alt="" title={user.displayName} />
      ) : (
        <FaUserAstronaut size={28} color="#403d39"></FaUserAstronaut>
      )}
      {user ? (
        <button onClick={handleLogout} className="btn">
          Logout
        </button>
      ) : (
        <Link
          to="/login"
          className="btn bg-[#ef233c] px-8 text-white text-base font-bold"
        >
          Login
        </Link>
      )}
    </div>
  );
};

export default CurrentUser;
