import AuthSide from "../features/auth/AuthSide";
import SignupForm from "../features/auth/SignupForm";

function Signup() {
  return (
    <div className="auth compact">
      <AuthSide />
      <SignupForm />
    </div>
  );
}

export default Signup;
