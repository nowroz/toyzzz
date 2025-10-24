import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useContext, useRef, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import AuthContext from "../contexts/AuthContext";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import { toast } from "react-toastify";
import { getErrorMessage } from "../utils/ErrorHandler";

const Login = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const [showingPassword, setShowingPassword] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const emailRef = useRef(null);

  console.log(location);

  const handleLogin = (event) => {
    event.preventDefault();

    const form = event.target;

    const email = form.email.value.trim();
    const password = form.password.value;

    console.log("Login:", email, password);

    signInUser(email, password)
      .then((userCredential) => {
        console.log(userCredential.user);
        form.reset();
        toast.success("Logged in successfully");
        navigate(location?.state ?? "/");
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
        navigate(location?.state ?? "/");
      })
      .catch((error) => {
        toast.error(getErrorMessage(error));
      });
  };

  const handlePasswordVisibility = () => {
    setShowingPassword(!showingPassword);
  };

  const handleForgotPassword = () => {
    navigate("/forgot-password", {
      state: { email: emailRef.current.value.trim() },
    });
  };

  return (
    <section className="container mx-auto px-4 py-20">
      <title>Toyzzz | Login</title>
      <div className="grid lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2 flex justify-center lg:justify-start items-center gap-4 mb-8">
          <DotLottieReact
            className="hidden lg:block w-[45%]"
            src="https://lottie.host/cc76469f-d42d-46f8-ad25-708572e53c97/Pd3DFLkUlE.lottie"
            loop
            autoplay
          ></DotLottieReact>
          <div className="space-y-3">
            <h1 className="text-5xl sm:text-7xl font-bold text-[#484848]">
              Login
            </h1>
            <p className="text-base sm:text-xl text-gray-500 text-center lg:text-left">
              Get in, quick!
            </p>
          </div>
        </div>
        <div className="w-full sm:w-[70%] lg:w-full mx-auto">
          <form
            onSubmit={handleLogin}
            className="p-6 border border-gray-200 rounded-2xl shadow-lg"
          >
            <fieldset className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-sm text-gray-500">
                  Email
                </label>
                <input
                  ref={emailRef}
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
              <button
                onClick={handleForgotPassword}
                type="button"
                className="w-max text-sm cursor-pointer hover:underline"
              >
                Forgot password?
              </button>
              <div className="flex flex-col gap-1">
                <button className="btn bg-[#6b88ef] rounded-xl font-bold text-white">
                  Login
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
                Don't have an account?{" "}
                <Link
                  className="text-[#22a9d6] hover:text-[#5bc0eb] font-bold"
                  to="/register"
                >
                  Register
                </Link>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
