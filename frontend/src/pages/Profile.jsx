function Profile() {
  return (
    <div className="wrap" style={{ paddingBottom: 72 }}>
      <div className="page-h">
        <h1>Your profile</h1>
        <p>Update how you appear to others and keep your account secure.</p>
      </div>
      <div className="prof">
        <form className="panel" noValidate>
          <h2>Details</h2>
          <p>Your photo is resized on the server after upload.</p>
          <div className="upl">
            <span className="av lg">LB</span>
            <div>
              <label className="btn ghost sm" style={{ cursor: "pointer" }}>
                Upload photo
                <input type="file" accept="image/*" hidden />
              </label>
              <p className="muted" style={{ fontSize: 13.5, marginTop: 8 }}>
                JPG or PNG, up to 5 MB.
              </p>
            </div>
          </div>
          <div className="field">
            <label htmlFor="pfn">Full name</label>
            <input
              id="pfn"
              className="inp"
              type="text"
              defaultValue="Lina Bensalem"
              placeholder=""
            />
          </div>
          <div className="field">
            <label htmlFor="pem">Email</label>
            <input
              id="pem"
              className="inp"
              defaultValue="lina@school.dz"
              disabled
            />
            <span className="hint">Your email cannot be changed here.</span>
          </div>
          <div className="field">
            <label htmlFor="pbio">Short bio</label>
            <textarea
              id="pbio"
              className="inp"
              defaultValue="Self-taught and learning to build for the web."
              maxLength={240}
            />
          </div>
          <button className="btn">Save changes</button>
        </form>
        <form className="panel" noValidate>
          <h2>Password</h2>
          <p>Changing it signs you out on your other devices.</p>
          <div className="field">
            <label htmlFor="cp">Current password</label>
            <div className="pw">
              <input
                id="cp"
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
          <div className="field">
            <label htmlFor="np2">New password</label>
            <div className="pw">
              <input
                id="np2"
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
            <label htmlFor="npc2">Confirm new password</label>
            <div className="pw">
              <input
                id="npc2"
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
          <button className="btn">Change password</button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
