import AuthSide from "../features/auth/AuthSide";
import LoginForm from "../features/auth/LoginForm";

function Login() {
  return (
    <div className="auth compact">
      <AuthSide />
      <LoginForm />
    </div>
  );
}

export default Login;
