import { Link } from "react-router";
import InputError from "../../ui/InputError";
import { useForm } from "react-hook-form";
import { errorMessage } from "../../lib/api";

function SignupForm() {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm();
  const { signup, isPending, isError, error } = useSignup();

  const handleOnSubmit = (data) => signup(data);

  return (
    <div className="auth-main">
      <div className="auth-box">
        <h1>Create your account</h1>
        <p>It takes less than a minute.</p>
        <div className="seg" role="tablist">
          <button role="tab" aria-selected="false">
            <Link to="/login">Log in</Link>
          </button>

          <button role="tab" aria-selected="true">
            <Link to="/signup">Sign up</Link>
          </button>
        </div>
        <form onSubmit={handleSubmit(handleOnSubmit)}>
          <div className="field">
            <label htmlFor="fn">Full name</label>
            <input
              id="fn"
              className="inp"
              type="text"
              {...register("fullname", {
                required: "the full name is required",
                minLength: {
                  value: 3,
                  message: "the full name must at least 3 caracters",
                },
              })}
            />
            {errors.fullname?.message && (
              <InputError error={errors.fullname.message} />
            )}
          </div>
          <div className="field">
            <label htmlFor="em2">Email</label>
            <input
              id="em2"
              className="inp bad"
              type="email"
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
            <label htmlFor="pw2">Password</label>
            <div className="pw">
              <input
                id="pw2"
                className="inp"
                type="password"
                {...register("password", {
                  required: "the password is required",
                  minLength: {
                    value: 8,
                    message: "the password must be at least 8 caracters.",
                  },
                })}
              />
              {errors.password?.message && (
                <InputError error={errors.password.message} />
              )}
              <button type="button" aria-label="Show password">
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
              </button>
            </div>
            {/* <div className="meter" aria-hidden="true">
              <i className="on2" />
              <i className="on2" />
              <i />
            </div> */}
            {/* <span className="hint">At least 8 characters.</span> */}
          </div>
          <div className="field">
            <label htmlFor="pw3">Confirm password</label>
            <div className="pw">
              <input
                id="pw3"
                className="inp"
                {...register("passwordConfirm", {
                  required: "the confirm password is required",
                  validate: (value) => {
                    value === getValues("password") ||
                      "passwords do not matchs ";
                  },
                })}
              />
              {errors.passwordConfirm?.message && (
                <InputError error={errors.passwordConfirm.message} />
              )}
              <button type="button" aria-label="Show password">
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
              </button>
            </div>
            {/* <span className="err" role="alert">
              <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
              </svg>
              The passwords do not match.
            </span> */}
          </div>
          {isError && (
            <div className="note err" role="alert">
              <span>{errorMessage(error)}</span>
            </div>
          )}
          <button className="btn block" disabled={isPending}>
            {isPending ? "Creating..." : "Create account"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignupForm;
