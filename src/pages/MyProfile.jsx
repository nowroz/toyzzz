import { useContext } from "react";
import AuthContext from "../contexts/AuthContext";
import { LuCircleUser } from "react-icons/lu";
import { toast } from "react-toastify";
import { getErrorMessage } from "../utils/ErrorHandler";

const MyProfile = () => {
  const { user, setUser, updateUserProfile } = useContext(AuthContext);

  const handleUpdateProfile = (event) => {
    event.preventDefault();

    const form = event.target;

    const name = form.name.value.trim();
    const photoURL = form.photoURL.value.trim();

    console.log("My Profile:", name, photoURL);

    updateUserProfile(name, photoURL)
      .then(() => {
        setUser({ ...user, displayName: name, photoURL });
        toast.success("Profile updated");
      })
      .catch((error) => toast.error(getErrorMessage(error)));
  };

  return (
    <section className="container mx-auto px-4 py-20">
      <title>Toyzzz | My Profile</title>
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10">
        <div className="w-max sm:min-w-54 p-6 border border-gray-100 shadow-md rounded-2xl flex flex-col items-center">
          {user?.photoURL ? (
            <img
              className="w-36 h-36 rounded-full outline-2 outline-offset-4 outline-[#d9d9d9] mb-8"
              src={user.photoURL}
              alt=""
            />
          ) : (
            <LuCircleUser
              size={144}
              color="#ced4da"
              className="mb-6"
            ></LuCircleUser>
          )}
          <h3 className="text-2xl font-bold text-[#403d39] mb-2">
            {user?.displayName ?? "John Doe"}
          </h3>
          <h4>{user.email}</h4>
        </div>

        <form
          onSubmit={handleUpdateProfile}
          className="w-full sm:w-[80%] lg:w-[50%] p-6 border border-gray-200 rounded-2xl shadow-lg"
        >
          <fieldset className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-sm text-gray-500">
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                defaultValue={user?.displayName ?? ""}
                placeholder="Name"
                autoComplete="on"
                required
                className="border border-gray-300 rounded-xl px-3 py-1 placeholder:text-gray-400 focus:outline-gray-400"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="photoURL" className="text-sm text-gray-500">
                Photo URL
              </label>
              <input
                type="text"
                name="photoURL"
                id="photoURL"
                defaultValue={user?.photoURL ?? ""}
                placeholder="https://example.com/photo.png"
                autoComplete="on"
                className="border border-gray-300 rounded-xl px-3 py-1 placeholder:text-gray-400 focus:outline-gray-400"
              />
            </div>

            <button className="btn bg-[#6b88ef] rounded-xl font-bold text-white">
              Update Profile
            </button>
          </fieldset>
        </form>
      </div>
    </section>
  );
};

export default MyProfile;
