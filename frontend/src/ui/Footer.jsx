function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="cols">
          <div>
            <div className="logo">
              <b>sJ</b>
              <span>schoolJS</span>
            </div>
            <p style={{ maxWidth: "34ch", opacity: 0.85 }}>
              Small classes, real teachers and a start date you can put in your
              calendar.
            </p>
          </div>
          <div>
            <h4>Learn</h4>
            <ul>
              <li>
                <button>All courses</button>
              </li>
              <li>
                <button>Blog</button>
              </li>
            </ul>
          </div>
          <div>
            <h4>Account</h4>
            <ul>
              <li>
                <button>Log in</button>
              </li>
              <li>
                <button>Create an account</button>
              </li>
            </ul>
          </div>
          <div>
            <h4>Domains</h4>
            <ul>
              <li>
                <button>Web development</button>
              </li>
              <li>
                <button>Data & AI</button>
              </li>
              <li>
                <button>Design</button>
              </li>
            </ul>
          </div>
        </div>
        <small>© 2026 schoolJS</small>
      </div>
    </footer>
  );
}

export default Footer;
