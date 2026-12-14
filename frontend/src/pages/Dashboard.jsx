function Dashboard() {
  return (
    <>
      {/* ===== STUDENT DASHBOARD ===== */}
      <div className="screen-tag">Screen: Student dashboard</div>
      <div className="wrap" style={{ paddingBottom: 72 }}>
        <div className="dash-h">
          <div>
            <h1>Hello, Lina</h1>
            <p>Here is where your courses stand.</p>
          </div>
          <div className="row-inline">
            <span className="chip student">student</span>
            <button className="btn ghost sm">Profile</button>
          </div>
        </div>
        <div className="sums">
          <div className="sum">
            <small>Enrolled</small>
            <b>3</b>
          </div>
          <div className="sum">
            <small>In progress</small>
            <b>1</b>
          </div>
          <div className="sum">
            <small>Completed</small>
            <b>1</b>
          </div>
          <div className="sum">
            <small>Reviews written</small>
            <b>1</b>
          </div>
        </div>
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected="true">
            My courses
          </button>
          <button role="tab" aria-selected="false">
            My reviews
          </button>
        </div>
        <div className="list">
          <div className="item">
            <span className="art" aria-hidden="true">
              <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">
                <rect width="400" height="210" fill="#12382C" />
                <g opacity=".12" stroke="#F2B01E">
                  <path d="M0 40H400" />
                  <path d="M0 80H400" />
                  <path d="M0 120H400" />
                  <path d="M0 160H400" />
                </g>
                <g
                  fill="none"
                  stroke="#F2B01E"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M130 70 L80 105 L130 140" />
                  <path d="M270 70 L320 105 L270 140" />
                  <path d="M225 55 L175 155" opacity=".6" />
                </g>
              </svg>
            </span>
            <div>
              <h3>JavaScript from the ground up</h3>
              <p>Yacine Merabet. Starts 19 Dec 2026</p>
              <div
                className="prog"
                role="progressbar"
                aria-valuenow="45"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-label="Progress"
              >
                <i style={{ width: "45%" }} />
              </div>
            </div>
            <div className="act">
              <span className="chip active">In progress</span>
              <button className="btn ghost sm">Open</button>
            </div>
          </div>
          <div className="item">
            <span className="art" aria-hidden="true">
              <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">
                <rect width="400" height="210" fill="#1B3A5B" />
                <g opacity=".12" stroke="#9FD3C7">
                  <path d="M0 40H400" />
                  <path d="M0 80H400" />
                  <path d="M0 120H400" />
                  <path d="M0 160H400" />
                </g>
                <g fill="#9FD3C7">
                  <rect
                    x="70"
                    y="100"
                    width="24"
                    height="60"
                    rx="5"
                    opacity="0.35"
                  />
                  <rect
                    x="110"
                    y="60"
                    width="24"
                    height="100"
                    rx="5"
                    opacity="0.65"
                  />
                  <rect
                    x="150"
                    y="115"
                    width="24"
                    height="45"
                    rx="5"
                    opacity="0.95"
                  />
                  <rect
                    x="190"
                    y="50"
                    width="24"
                    height="110"
                    rx="5"
                    opacity="0.35"
                  />
                  <rect
                    x="230"
                    y="90"
                    width="24"
                    height="70"
                    rx="5"
                    opacity="0.65"
                  />
                  <rect
                    x="270"
                    y="65"
                    width="24"
                    height="95"
                    rx="5"
                    opacity="0.95"
                  />
                  <rect
                    x="310"
                    y="110"
                    width="24"
                    height="50"
                    rx="5"
                    opacity="0.35"
                  />
                </g>
              </svg>
            </span>
            <div>
              <h3>Data analysis with Python</h3>
              <p>Samira Khelif. Starts 22 Dec 2026</p>
              <div
                className="prog"
                role="progressbar"
                aria-valuenow="100"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-label="Progress"
              >
                <i style={{ width: "100%" }} />
              </div>
            </div>
            <div className="act">
              <span className="chip completed">Completed</span>
              <button className="btn ghost sm">Open</button>
            </div>
          </div>
          <div className="item">
            <span className="art" aria-hidden="true">
              <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">
                <rect width="400" height="210" fill="#5B2A3C" />
                <g opacity=".12" stroke="#F6C9A8">
                  <path d="M0 40H400" />
                  <path d="M0 80H400" />
                  <path d="M0 120H400" />
                  <path d="M0 160H400" />
                </g>
                <g fill="none" stroke="#F6C9A8" strokeWidth="4">
                  <circle cx="160" cy="105" r="50" opacity=".9" />
                  <circle cx="220" cy="105" r="50" opacity=".6" />
                  <circle cx="280" cy="105" r="50" opacity=".35" />
                </g>
              </svg>
            </span>
            <div>
              <h3>Interface design studio</h3>
              <p>Karim Ouali. Starts 31 Dec 2026</p>
              <div
                className="prog"
                role="progressbar"
                aria-valuenow="0"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-label="Progress"
              >
                <i style={{ width: "0%" }} />
              </div>
            </div>
            <div className="act">
              <span className="chip pending">Pending</span>
              <button className="btn ghost sm">Open</button>
            </div>
          </div>
        </div>
        <div className="gap-top" />
        <div className="list">
          <div className="item" style={{ gridTemplateColumns: "1fr auto" }}>
            <div>
              <h3>Data analysis with Python</h3>
              <div style={{ margin: "6px 0" }}>
                <span className="stars" role="img" aria-label="5 out of 5">
                  <svg
                    className="i fill "
                    style={{ width: 16, height: 16 }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                  </svg>
                  <svg
                    className="i fill "
                    style={{ width: 16, height: 16 }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                  </svg>
                  <svg
                    className="i fill "
                    style={{ width: 16, height: 16 }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                  </svg>
                  <svg
                    className="i fill "
                    style={{ width: 16, height: 16 }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                  </svg>
                  <svg
                    className="i fill "
                    style={{ width: 16, height: 16 }}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                  </svg>
                </span>
              </div>
              <p>The cleaning week alone was worth it.</p>
            </div>
            <div className="act">
              <button className="btn ghost sm">
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4" />
                </svg>
                Edit
              </button>
              <button className="btn ghost sm">
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />
                </svg>
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* ===== INSTRUCTOR DASHBOARD ===== */}
      <div className="screen-tag">Screen: Instructor dashboard</div>
      <div className="wrap" style={{ paddingBottom: 72 }}>
        <div className="dash-h">
          <div>
            <h1>My teaching</h1>
            <p>Your courses and what students think of them.</p>
          </div>
          <div className="row-inline">
            <span className="chip instructor">instructor</span>
            <button className="btn ghost sm">Profile</button>
          </div>
        </div>
        <div className="sums">
          <div className="sum">
            <small>Courses</small>
            <b>2</b>
          </div>
          <div className="sum">
            <small>Students</small>
            <b>3</b>
          </div>
          <div className="sum">
            <small>Reviews</small>
            <b>3</b>
          </div>
          <div className="sum">
            <small>Instructor rating</small>
            <b>4.8</b>
          </div>
        </div>
        <div className="list">
          <div className="item">
            <span className="art" aria-hidden="true">
              <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">
                <rect width="400" height="210" fill="#12382C" />
                <g opacity=".12" stroke="#F2B01E">
                  <path d="M0 40H400" />
                  <path d="M0 80H400" />
                  <path d="M0 120H400" />
                  <path d="M0 160H400" />
                </g>
                <g
                  fill="none"
                  stroke="#F2B01E"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M130 70 L80 105 L130 140" />
                  <path d="M270 70 L320 105 L270 140" />
                  <path d="M225 55 L175 155" opacity=".6" />
                </g>
              </svg>
            </span>
            <div>
              <h3>JavaScript from the ground up</h3>
              <p>Starts 19 Dec 2026. 2 students enrolled.</p>
            </div>
            <div className="act">
              <span className="rate">
                <svg
                  className="i sm fill"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
                4.5
              </span>
              <button className="btn ghost sm">View</button>
            </div>
          </div>
          <div className="item">
            <span className="art" aria-hidden="true">
              <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">
                <rect width="400" height="210" fill="#12382C" />
                <g opacity=".12" stroke="#F2B01E">
                  <path d="M0 40H400" />
                  <path d="M0 80H400" />
                  <path d="M0 120H400" />
                  <path d="M0 160H400" />
                </g>
                <g
                  fill="none"
                  stroke="#F2B01E"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M130 70 L80 105 L130 140" />
                  <path d="M270 70 L320 105 L270 140" />
                  <path d="M225 55 L175 155" opacity=".6" />
                </g>
              </svg>
            </span>
            <div>
              <h3>Node and Express APIs</h3>
              <p>Starts 26 Dec 2026. 1 student enrolled.</p>
            </div>
            <div className="act">
              <button className="btn ghost sm">View</button>
            </div>
          </div>
        </div>
      </div>
      {/* ===== ADMIN DASHBOARD ===== */}
      <div className="screen-tag">Screen: Admin dashboard (Courses tab)</div>
      <div className="wrap" style={{ paddingBottom: 72 }}>
        <div className="dash-h">
          <div>
            <h1>Manage the school</h1>
            <p>Courses, enrollments, articles and people in one place.</p>
          </div>
          <div className="row-inline">
            <span className="chip admin">admin</span>
            <button className="btn ghost sm">Profile</button>
          </div>
        </div>
        <div className="sums">
          <div className="sum">
            <small>Courses</small>
            <b>6</b>
          </div>
          <div className="sum">
            <small>Waiting for approval</small>
            <b>2</b>
          </div>
          <div className="sum">
            <small>Students</small>
            <b>3</b>
          </div>
          <div className="sum">
            <small>Posts</small>
            <b>4</b>
          </div>
        </div>
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected="true">
            Courses<span className="n">6</span>
          </button>
          <button role="tab" aria-selected="false">
            Enrollments<span className="n">6</span>
          </button>
          <button role="tab" aria-selected="false">
            Blog<span className="n">4</span>
          </button>
          <button role="tab" aria-selected="false">
            Reviews<span className="n">4</span>
          </button>
          <button role="tab" aria-selected="false">
            Users<span className="n">7</span>
          </button>
        </div>
        <div className="toolbar">
          <h2>Courses</h2>
          <button className="btn sm">
            <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            New course
          </button>
        </div>
        <div className="tbl-w">
          <table className="tbl">
            <thead>
              <tr>
                <th>Course</th>
                <th>Instructor</th>
                <th>Starts</th>
                <th>Price</th>
                <th className="right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b>JavaScript from the ground up</b>
                  <br />
                  <span className="muted" style={{ fontSize: 13.5 }}>
                    Web development, Beginner
                  </span>
                </td>
                <td>Yacine Merabet</td>
                <td>19 Dec 2026</td>
                <td>$120</td>
                <td className="right">
                  <button className="icon-btn inl" aria-label="Edit">
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4" />
                    </svg>
                  </button>
                  <button className="icon-btn inl" aria-label="Delete">
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />
                    </svg>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <b>Node and Express APIs</b>
                  <br />
                  <span className="muted" style={{ fontSize: 13.5 }}>
                    Web development, Intermediate
                  </span>
                </td>
                <td>Yacine Merabet</td>
                <td>26 Dec 2026</td>
                <td>$180</td>
                <td className="right">
                  <button className="icon-btn inl" aria-label="Edit">
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4" />
                    </svg>
                  </button>
                  <button className="icon-btn inl" aria-label="Delete">
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />
                    </svg>
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  <b>Data analysis with Python</b>
                  <br />
                  <span className="muted" style={{ fontSize: 13.5 }}>
                    Data & AI, Beginner
                  </span>
                </td>
                <td>Samira Khelif</td>
                <td>22 Dec 2026</td>
                <td>$150</td>
                <td className="right">
                  <button className="icon-btn inl" aria-label="Edit">
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4" />
                    </svg>
                  </button>
                  <button className="icon-btn inl" aria-label="Delete">
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="toolbar gap-top">
          <h2>Enrollments tab</h2>
        </div>
        <div className="tbl-w">
          <table className="tbl">
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Status</th>
                <th className="right">Remove</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Lina Bensalem</td>
                <td>JavaScript from the ground up</td>
                <td>
                  <select
                    className="sel"
                    defaultValue="In progress"
                    aria-label="Status"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In progress">In progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </td>
                <td className="right">
                  <button
                    className="icon-btn inl"
                    aria-label="Delete enrollment"
                  >
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />
                    </svg>
                  </button>
                </td>
              </tr>
              <tr>
                <td>Rayan Zerrouki</td>
                <td>Data analysis with Python</td>
                <td>
                  <select
                    className="sel"
                    defaultValue="Completed"
                    aria-label="Status"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In progress">In progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </td>
                <td className="right">
                  <button
                    className="icon-btn inl"
                    aria-label="Delete enrollment"
                  >
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />
                    </svg>
                  </button>
                </td>
              </tr>
              <tr>
                <td>Meriem Haddad</td>
                <td>Node and Express APIs</td>
                <td>
                  <select
                    className="sel"
                    defaultValue="Pending"
                    aria-label="Status"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In progress">In progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </td>
                <td className="right">
                  <button
                    className="icon-btn inl"
                    aria-label="Delete enrollment"
                  >
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="toolbar gap-top">
          <h2>Users tab</h2>
        </div>
        <div className="tbl-w">
          <table className="tbl">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <span className="av ">LB</span>
                    <b>Lina Bensalem</b>
                  </span>
                </td>
                <td>lina@school.dz</td>
                <td>
                  <select
                    className="sel"
                    defaultValue="student"
                    aria-label="Role"
                  >
                    <option value="student">student</option>
                    <option value="instructor">instructor</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
              </tr>
              <tr>
                <td>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <span className="av ">YM</span>
                    <b>Yacine Merabet</b>
                  </span>
                </td>
                <td>yacine@school.dz</td>
                <td>
                  <select
                    className="sel"
                    defaultValue="instructor"
                    aria-label="Role"
                  >
                    <option value="student">student</option>
                    <option value="instructor">instructor</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
              </tr>
              <tr>
                <td>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <span className="av ">NC</span>
                    <b>Nadia Cherif</b>
                  </span>
                </td>
                <td>nadia@school.dz</td>
                <td>
                  <select
                    className="sel"
                    defaultValue="admin"
                    aria-label="Role"
                  >
                    <option value="student">student</option>
                    <option value="instructor">instructor</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
