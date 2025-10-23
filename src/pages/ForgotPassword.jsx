import { useContext } from "react";
import { useLocation, useNavigate } from "react-router";
import AuthContext from "../contexts/AuthContext";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { toast } from "react-toastify";
import { getErrorMessage } from "../utils/ErrorHandler";

const MySwal = withReactContent(Swal);

const ForgotPassword = () => {
  const location = useLocation();
  const { resetPassword } = useContext(AuthContext);

  const { email } = location.state;
  console.log(email);

  const handleResetPassword = (event) => {
    event.preventDefault();

    const email = event.target.email.value.trim();

    console.log(email);

    resetPassword(email)
      .then(() => {
        window.location.assign("https://gmail.com");
      })
      .catch((error) => toast.error(getErrorMessage(error)));
  };

  return (
    <section className="container mx-auto px-4 py-20 flex flex-col gap-8">
      <title>Toyzzz | Forgot Password</title>
      <div>
        <h1 className="text-5xl font-bold text-[#484848] mb-2">
          Reset Password
        </h1>
        <p className="text-xl text-gray-500">
          Enter your email to reset your password
        </p>
      </div>
      <form
        onSubmit={handleResetPassword}
        className="w-1/2 p-6 border border-gray-200 rounded-2xl shadow-lg"
      >
        <fieldset className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm text-gray-500">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              defaultValue={email}
              placeholder="Email"
              autoComplete="on"
              required
              className="border border-gray-300 rounded-xl px-3 py-1 placeholder:text-gray-400 focus:outline-gray-400"
            />
          </div>
          <button className="btn bg-[#6b88ef] rounded-xl font-bold text-white">
            Reset Password
          </button>
        </fieldset>
      </form>
    </section>
  );
};

export default ForgotPassword;
