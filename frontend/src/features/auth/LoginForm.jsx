import { Link } from "react-router";
import { useForm } from "react-hook-form";
import InputError from "../../ui/InputError";
import { errorMessage } from "../../lib/api";
import { useLogin } from "./useLogin";

function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { login, isPending, isError, error } = useLogin();

  const handleOnSubmit = ({ email, password }) => login({ email, password });
  return (
    <div className="auth-main">
      <div className="auth-box">
        <h1>Welcome back</h1>
        <p>Log in to see your courses.</p>
        <div className="seg" role="tablist">
          <button role="tab" aria-selected="true">
            <Link to="/login">Log in</Link>
          </button>

          <button role="tab" aria-selected="false">
            <Link to="/signup">Sign up</Link>
          </button>
        </div>
        <div className="note info">
          <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
          </svg>
          <span>Log in as a student to reserve your place.</span>
        </div>
        <form onSubmit={handleSubmit(handleOnSubmit)}>
          <div className="field">
            <label htmlFor="em">Email</label>
            <input
              id="em"
              className="inp"
              type="email"
              //   defaultValue=""
              //   placeholder="you@example.com"
              //   autoComplete="email"
              {...register("email", {
                required: "email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Invalid email",
                },
              })}
            />
            {errors.email?.message && (
              <InputError error={errors.email.message} />
            )}
          </div>
          <div className="field">
            <label htmlFor="pw">Password</label>
            <div className="pw">
              <input
                id="pw"
                className="inp"
                type="password"
                {...register("password", {
                  required: "password is required",
                  minLength: {
                    value: 8,
                    message: "password must be at least 8 caracters",
                  },
                })}
              />
              {errors.password?.message && (
                <InputError error={errors.password.message} />
              )}
              {/* <button type="button" aria-label="Show password">
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
              </button> */}
            </div>
          </div>
          <div className="right" style={{ marginBottom: 18, marginTop: -6 }}>
            {/* <button type="button" className="link"> */}
            <Link to="/forgotPassword" className="link">
              Forgot your password?
            </Link>
            {/* </button> */}
          </div>

          {isError && (
            <div className="note err" role="alert">
              <span>{errorMessage(error)}</span>
            </div>
          )}

          <button className="btn block" disabled={isPending}>
            {isPending ? "Logging in..." : "Log in"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
