function Signup() {
  return (
    <div className="auth compact">
      <div className="auth-side">
        <h2>Your place in class starts here.</h2>
        <ul>
          <li>
            <b>1</b>
            <div>
              <strong>Reserve in a minute</strong>
              <p>Create an account, pick a course and enroll.</p>
            </div>
          </li>
          <li>
            <b>2</b>
            <div>
              <strong>Follow your progress</strong>
              <p>See every enrollment as pending, in progress or completed.</p>
            </div>
          </li>
          <li>
            <b>3</b>
            <div>
              <strong>Review what you learned</strong>
              <p>Rate courses and instructors to guide other students.</p>
            </div>
          </li>
        </ul>
      </div>
      <div className="auth-main">
        <div className="auth-box">
          <h1>Create your account</h1>
          <p>It takes less than a minute.</p>
          <div className="seg" role="tablist">
            <button role="tab" aria-selected="false">
              Log in
            </button>
            <button role="tab" aria-selected="true">
              Sign up
            </button>
          </div>
          <form noValidate>
            <div className="field">
              <label htmlFor="fn">Full name</label>
              <input
                id="fn"
                className="inp"
                type="text"
                defaultValue=""
                placeholder=""
                autoComplete="name"
              />
            </div>
            <div className="field">
              <label htmlFor="em2">Email</label>
              <input
                id="em2"
                className="inp bad"
                type="email"
                defaultValue="lina@school"
                placeholder=""
                autoComplete="email"
              />
              <span className="err" role="alert">
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
                </svg>
                Enter a valid email address.
              </span>
            </div>
            <div className="field">
              <label htmlFor="pw2">Password</label>
              <div className="pw">
                <input
                  id="pw2"
                  className="inp"
                  type="password"
                  defaultValue=""
                  autoComplete="new-password"
                />
                <button type="button" aria-label="Show password">
                  <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z" />
                  </svg>
                </button>
              </div>
              <div className="meter" aria-hidden="true">
                <i className="on2" />
                <i className="on2" />
                <i />
              </div>
              <span className="hint">At least 8 characters.</span>
            </div>
            <div className="field">
              <label htmlFor="pw3">Confirm password</label>
              <div className="pw">
                <input
                  id="pw3"
                  className="inp"
                  type="password"
                  defaultValue=""
                  autoComplete="new-password"
                />
                <button type="button" aria-label="Show password">
                  <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z" />
                  </svg>
                </button>
              </div>
              <span className="err" role="alert">
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
                </svg>
                The passwords do not match.
              </span>
            </div>
            <button className="btn block">Create account</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
