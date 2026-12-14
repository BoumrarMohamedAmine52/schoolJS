function Header() {
  return (
    <header className="hd">
      <div className="wrap">
        <button className="logo" aria-label="schoolJS home">
          <b>sJ</b>
          <span>
            school<em>JS</em>
          </span>
        </button>
        <nav className="nav" aria-label="Main">
          <button aria-current="page">Home</button>
          <button>Courses</button>
          <button>Blog</button>
        </nav>
        <div className="sp" />
        <div className="acts">
          <button className="icon-btn" aria-label="Switch theme">
            <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" />
            </svg>
          </button>
          <button className="btn ghost sm">Log in</button>
          <button className="btn sm">Sign up</button>
          <button className="icon-btn burger" aria-label="Menu">
            <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
