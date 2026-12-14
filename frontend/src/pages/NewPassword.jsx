function NewPassword() {
  return (
    <div className="auth compact solo">
      <div className="auth-main">
        <div className="auth-box">
          <h1>Choose a new password</h1>
          <p>Pick something you have not used before.</p>
          <form noValidate>
            <div className="field">
              <label htmlFor="np">New password</label>
              <div className="pw">
                <input
                  id="np"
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
            </div>
            <div className="field">
              <label htmlFor="npc">Confirm new password</label>
              <div className="pw">
                <input
                  id="npc"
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
            </div>
            <button className="btn block">Save new password</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default NewPassword;
