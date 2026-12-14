function Stats() {
  return (
    <div className="wrap sec tight">
      <div className="sec-h">
        <div>
          <h2>Empty, error and loading states</h2>
        </div>
      </div>
      <div className="stack">
        <div className="state">
          <div className="ic">
            <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
              <path d="M11 4a7 7 0 105.2 11.7l4 4 1.4-1.4-4-4A7 7 0 0011 4z" />
            </svg>
          </div>
          <h3>No courses match</h3>
          <p>Try a different search or clear the filters to see everything.</p>
          <button className="btn">Clear filters</button>
        </div>
        <div className="state bad" role="alert">
          <div className="ic">
            <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
            </svg>
          </div>
          <h3>We could not load this</h3>
          <p>
            The server did not respond. Check your connection and try again.
            Nothing you entered was lost.
          </p>
          <button className="btn">Try again</button>
        </div>
      </div>
      <div className="gap-top" />
      <div className="grid" aria-busy="true" aria-label="Loading">
        <div className="sk-card">
          <div className="skel" />
          <div className="in">
            <div className="skel sk-line" style={{ width: "40%" }} />
            <div className="skel" style={{ height: 22, width: "85%" }} />
            <div className="skel sk-line" style={{ width: "60%" }} />
          </div>
        </div>
        <div className="sk-card">
          <div className="skel" />
          <div className="in">
            <div className="skel sk-line" style={{ width: "40%" }} />
            <div className="skel" style={{ height: 22, width: "85%" }} />
            <div className="skel sk-line" style={{ width: "60%" }} />
          </div>
        </div>
        <div className="sk-card">
          <div className="skel" />
          <div className="in">
            <div className="skel sk-line" style={{ width: "40%" }} />
            <div className="skel" style={{ height: 22, width: "85%" }} />
            <div className="skel sk-line" style={{ width: "60%" }} />
          </div>
        </div>
      </div>
      <div className="gap-top" />
      <div className="stack">
        <div className="note ok">
          <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <span>Success message</span>
        </div>
        <div className="note err">
          <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
          </svg>
          <span>Error message</span>
        </div>
        <div className="note info">
          <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
          </svg>
          <span>Information message</span>
        </div>
        <div className="note warn">
          <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />
          </svg>
          <span>Warning message</span>
        </div>
      </div>
      <div className="gap-top chips-row">
        <span className="chip pending">Pending</span>
        <span className="chip active">In progress</span>
        <span className="chip completed">Completed</span>
        <span className="chip admin">admin</span>
        <span className="chip instructor">instructor</span>
        <span className="chip student">student</span>
      </div>
      <div className="toasts static" role="status">
        <div className="toast">
          <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          Enrolled. Your place is pending.
        </div>
        <div className="toast bad">
          <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
          </svg>
          Something went wrong
        </div>
      </div>
      <div className="pop static" role="menu">
        <div className="who">
          <b>Lina Bensalem</b>
          <small>lina@school.dz</small>
        </div>
        <button role="menuitem">
          <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3V4zM5 17a3 3 0 013-3h10" />
          </svg>
          My learning
        </button>
        <button role="menuitem">
          <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0" />
          </svg>
          Profile and password
        </button>
        <button role="menuitem">
          <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9" />
          </svg>
          Log out
        </button>
      </div>
      <div className="gap-top" />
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
            <button>My learning</button>
          </nav>
          <div className="sp" />
          <div className="acts">
            <button className="icon-btn" aria-label="Switch theme">
              <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" />
              </svg>
            </button>
            <div className="menu">
              <button className="me" aria-haspopup="menu">
                <span className="av">LB</span>
                <span className="nm">Lina</span>
              </button>
            </div>
            <button className="icon-btn burger" aria-label="Menu">
              <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Stats;
