function Courses() {
  return (
    <div className="wrap">
      <div className="page-h">
        <h1>Courses</h1>
        <p>Find a course that fits your level and your calendar.</p>
      </div>
      <div className="bar">
        <label className="search">
          <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
            <path d="M11 4a7 7 0 105.2 11.7l4 4 1.4-1.4-4-4A7 7 0 0011 4z" />
          </svg>
          <span className="sr">Search courses</span>
          <input placeholder="Search by title, topic or instructor" />
        </label>
        <label>
          <span className="sr">Sort by</span>
          <select className="sel" defaultValue="soon">
            <option value="soon">Starting soonest</option>
            <option value="rating">Highest rated</option>
            <option value="cheap">Lowest price</option>
          </select>
        </label>
      </div>
      <div className="fl" role="group" aria-label="Filters">
        <button className="chip on">All domains</button>
        <button className="chip">Web development</button>
        <button className="chip">Data & AI</button>
        <button className="chip">Design</button>
        <span style={{ width: 12 }} />
        <button className="chip on">Any level</button>
        <button className="chip">Beginner</button>
        <button className="chip">Intermediate</button>
        <button className="chip">Advanced</button>
      </div>
      <p className="count">6 courses</p>
      <div className="grid">
        <button className="card click">
          <span style={{ position: "relative", display: "block" }}>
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
            <span
              className="chip"
              style={{
                position: "absolute",
                left: 12,
                top: 12,
                background: "var(--surface)",
              }}
            >
              Beginner
            </span>
          </span>
          <span className="body">
            <span className="dom">Web development</span>
            <h3>JavaScript from the ground up</h3>
            <span className="by">
              <span className="av ">YM</span>Yacine Merabet
            </span>
            <span className="meta">
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
                </svg>
                19 Dec
              </span>
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />
                </svg>
                8 weeks
              </span>
            </span>
            <span className="foot">
              <span className="price">$120</span>
              <span className="rate">
                <svg
                  className="i sm fill"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
                4.8
              </span>
            </span>
          </span>
        </button>
        <button className="card click">
          <span style={{ position: "relative", display: "block" }}>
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
            <span
              className="chip"
              style={{
                position: "absolute",
                left: 12,
                top: 12,
                background: "var(--surface)",
              }}
            >
              Intermediate
            </span>
          </span>
          <span className="body">
            <span className="dom">Web development</span>
            <h3>Node and Express APIs</h3>
            <span className="by">
              <span className="av ">YM</span>Yacine Merabet
            </span>
            <span className="meta">
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
                </svg>
                26 Dec
              </span>
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />
                </svg>
                10 weeks
              </span>
            </span>
            <span className="foot">
              <span className="price">$180</span>
              <span className="rate">
                <svg
                  className="i sm fill"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
                4.7
              </span>
            </span>
          </span>
        </button>
        <button className="card click">
          <span style={{ position: "relative", display: "block" }}>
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
            <span
              className="chip"
              style={{
                position: "absolute",
                left: 12,
                top: 12,
                background: "var(--surface)",
              }}
            >
              Beginner
            </span>
          </span>
          <span className="body">
            <span className="dom">Data & AI</span>
            <h3>Data analysis with Python</h3>
            <span className="by">
              <span className="av ">SK</span>Samira Khelif
            </span>
            <span className="meta">
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
                </svg>
                22 Dec
              </span>
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />
                </svg>
                6 weeks
              </span>
            </span>
            <span className="foot">
              <span className="price">$150</span>
              <span className="rate">
                <svg
                  className="i sm fill"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
                4.9
              </span>
            </span>
          </span>
        </button>
        <button className="card click">
          <span style={{ position: "relative", display: "block" }}>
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
            <span
              className="chip"
              style={{
                position: "absolute",
                left: 12,
                top: 12,
                background: "var(--surface)",
              }}
            >
              Advanced
            </span>
          </span>
          <span className="body">
            <span className="dom">Data & AI</span>
            <h3>Machine learning, honestly</h3>
            <span className="by">
              <span className="av ">SK</span>Samira Khelif
            </span>
            <span className="meta">
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
                </svg>
                9 Jan
              </span>
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />
                </svg>
                12 weeks
              </span>
            </span>
            <span className="foot">
              <span className="price">$240</span>
              <span className="rate">
                <svg
                  className="i sm fill"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
                4.6
              </span>
            </span>
          </span>
        </button>
        <button className="card click">
          <span style={{ position: "relative", display: "block" }}>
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
            <span
              className="chip"
              style={{
                position: "absolute",
                left: 12,
                top: 12,
                background: "var(--surface)",
              }}
            >
              Intermediate
            </span>
          </span>
          <span className="body">
            <span className="dom">Design</span>
            <h3>Interface design studio</h3>
            <span className="by">
              <span className="av ">KO</span>Karim Ouali
            </span>
            <span className="meta">
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
                </svg>
                31 Dec
              </span>
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />
                </svg>
                8 weeks
              </span>
            </span>
            <span className="foot">
              <span className="price">$160</span>
              <span className="rate">
                <svg
                  className="i sm fill"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
                4.7
              </span>
            </span>
          </span>
        </button>
        <button className="card click">
          <span style={{ position: "relative", display: "block" }}>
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
            <span
              className="chip"
              style={{
                position: "absolute",
                left: 12,
                top: 12,
                background: "var(--surface)",
              }}
            >
              Beginner
            </span>
          </span>
          <span className="body">
            <span className="dom">Design</span>
            <h3>Design basics for developers</h3>
            <span className="by">
              <span className="av ">KO</span>Karim Ouali
            </span>
            <span className="meta">
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
                </svg>
                16 Dec
              </span>
              <span>
                <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />
                </svg>
                4 weeks
              </span>
            </span>
            <span className="foot">
              <span className="price">$90</span>
              <span className="chip">New</span>
            </span>
          </span>
        </button>
      </div>
      <div style={{ height: 72 }} />
    </div>
  );
}

export default Courses;
