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
    default:
      return error.message;
  }
};

export { getErrorMessage };
