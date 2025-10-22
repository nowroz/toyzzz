const getErrorMessage = (error) => {
  switch (error.code) {
    case "auth/email-already-in-use":
      return "This email is already registered";
    case "auth/invalid-email":
      return "Invalid email format";
    case "auth/weak-password":
      return "Password must be at least 6 characters";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password";
    case "auth/popup-closed-by-user":
      return "Sign-in popup was closed";
    case "auth/popup-blocked":
      return "Popup blocked. Please allow popups for this site";
    case "auth/cancelled-popup-request":
      return "Sign-in cancelled";
    case "auth/account-exists-with-different-credential":
      return "Account exists with different sign-in method";
    default:
      return error.message;
  }
};

export { getErrorMessage };
