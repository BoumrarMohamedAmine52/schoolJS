function Login() {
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
          <h1>Welcome back</h1>
          <p>Log in to see your courses.</p>
          <div className="seg" role="tablist">
            <button role="tab" aria-selected="true">
              Log in
            </button>
            <button role="tab" aria-selected="false">
              Sign up
            </button>
          </div>
          <div className="note info">
            <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
            </svg>
            <span>Log in as a student to reserve your place.</span>
          </div>
          <form noValidate>
            <div className="field">
              <label htmlFor="em">Email</label>
              <input
                id="em"
                className="inp"
                type="email"
                defaultValue=""
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div className="field">
              <label htmlFor="pw">Password</label>
              <div className="pw">
                <input
                  id="pw"
                  className="inp"
                  type="password"
                  defaultValue=""
                  autoComplete="current-password"
                />
                <button type="button" aria-label="Show password">
                  <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="right" style={{ marginBottom: 18, marginTop: -6 }}>
              <button type="button" className="link">
                Forgot your password?
              </button>
            </div>
            <button className="btn block">Log in</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
