function ForgotPassword() {
  return (
    <div className="auth compact solo">
      <div className="auth-main">
        <div className="auth-box">
          <button className="crumb">
            <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
            Back to log in
          </button>
          <h1>Reset your password</h1>
          <p>
            Enter your email and we will send you a link that works for 10
            minutes.
          </p>
          <div className="note ok">
            <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <span>
              If an account exists for <b>lina@school.dz</b>, a reset link is on
              its way.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
