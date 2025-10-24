import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useContext, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router";
import AuthContext from "../contexts/AuthContext";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { getErrorMessage } from "../utils/ErrorHandler";
import { toast } from "react-toastify";

const MySwal = withReactContent(Swal);

const Register = () => {
  const { createUser, updateUserProfile, signInWithGoogle } =
    useContext(AuthContext);
  const [showingPassword, setShowingPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (event) => {
    event.preventDefault();

    const form = event.target;

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const photoURL = form.photoURL.value.trim();
    const password = form.password.value;

    console.log("Register:", name, email, photoURL, password);

    const passwordRegEx = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    if (passwordRegEx.test(password) === false) {
      MySwal.fire({
        title: "Not Allowed",
        icon: "warning",
        text: "The password length must be at least 6 characters and must contain - an uppercase letter, a lowercase letter.",
      });

      return;
    }

    createUser(email, password)
      .then((userCredential) => {
        console.log(userCredential);
        updateUserProfile(name, photoURL)
          .then(() => {
            toast.success("Registration complete");
            form.reset();
            navigate("/");
          })
          .catch((error) => toast.error(getErrorMessage(error)));
      })
      .catch((error) => {
        toast.error(getErrorMessage(error));
      });
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then((result) => {
        console.log(result.user);
        toast.success("Logged in successfully");
        navigate("/");
      })
      .catch((error) => {
        toast.error(getErrorMessage(error));
      });
  };

  const handlePasswordVisibility = () => {
    setShowingPassword(!showingPassword);
  };

  return (
    <section className="container mx-auto px-4 py-20">
      <title>Toyzzz | Register</title>
      <div className="grid lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2 flex justify-center lg:justify-start items-center gap-4 mb-8">
          <DotLottieReact
            className="hidden xl:block w-[40%]"
            src="https://lottie.host/9377e4ba-5cf1-409b-854f-97881f077f38/APj2rxr1Lx.lottie"
            loop
            autoplay
          ></DotLottieReact>
          <div className="space-y-3">
            <h1 className="text-5xl sm:text-7xl font-bold text-[#484848]">
              Register
            </h1>
            <p className="text-base sm:text-xl text-gray-500 text-center lg:text-left">
              Fill up the form and register!
            </p>
          </div>
        </div>
        <div className="w-full sm:w-[70%] lg:w-full mx-auto">
          <form
            onSubmit={handleRegister}
            className="p-6 border border-gray-200 rounded-2xl shadow-lg"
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
                  placeholder="Name"
                  autoComplete="on"
                  required
                  className="border border-gray-300 rounded-xl px-3 py-1 placeholder:text-gray-400 focus:outline-gray-400"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-sm text-gray-500">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email"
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
                  placeholder="https://example.com/photo.png"
                  autoComplete="on"
                  className="border border-gray-300 rounded-xl px-3 py-1 placeholder:text-gray-400 focus:outline-gray-400"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="password" className="text-sm text-gray-500">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showingPassword ? "text" : "password"}
                    name="password"
                    id="password"
                    placeholder="Password"
                    autoComplete="off"
                    required
                    className="w-full border border-gray-300 rounded-xl px-3 py-1 placeholder:text-gray-400 focus:outline-gray-400"
                  />
                  <button
                    onClick={handlePasswordVisibility}
                    type="button"
                    className="absolute top-1/2 right-3 -translate-1/2"
                  >
                    {showingPassword ? (
                      <LuEye color="#6c757d"></LuEye>
                    ) : (
                      <LuEyeClosed color="#6c757d"></LuEyeClosed>
                    )}
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <button className="btn bg-[#6b88ef] rounded-xl font-bold text-white">
                  Register
                </button>
                <div className="px-8 flex items-center gap-3">
                  <div className="flex-1 border-b-1 border-gray-300"></div>
                  <p>or</p>
                  <div className="flex-1 border-b-1 border-gray-300"></div>
                </div>
                <button
                  onClick={handleGoogleSignIn}
                  type="button"
                  className="btn rounded-xl font-bold hover:bg-base-300"
                >
                  <FcGoogle size={16}></FcGoogle>
                  Continue with Google
                </button>
              </div>
              <p className="text-sm">
                Already have an account?{" "}
                <Link
                  className="text-[#22a9d6] hover:text-[#5bc0eb] font-bold"
                  to="/login"
                >
                  Login
                </Link>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Register;
