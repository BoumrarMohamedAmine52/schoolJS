function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Courses with a start date, a teacher and a finish line.</h1>
            <p className="lede">
              Pick a course, reserve your place, and learn in a small group with
              an instructor who reads your work.
            </p>
            <div className="cta">
              <button className="btn pop-btn">Browse courses</button>
              <button className="btn ghost">Create a free account</button>
            </div>
            <div className="doms">
              <button className="chip">
                Web development<span style={{ opacity: 0.6 }}>2</span>
              </button>
              <button className="chip">
                Data & AI<span style={{ opacity: 0.6 }}>2</span>
              </button>
              <button className="chip">
                Design<span style={{ opacity: 0.6 }}>2</span>
              </button>
            </div>
          </div>
          <div className="board" aria-label="Upcoming course starts">
            <div className="board-h">
              <h2>Starting soon</h2>
              <span>Sunday 13 December</span>
            </div>
            <button className="slot">
              <span className="dt">
                <b>16</b>
                <small>Dec</small>
              </span>
              <span>
                <h3>Design basics for developers</h3>
                <p>Karim Ouali, 4 weeks</p>
              </span>
              <span className="when">In 3 days</span>
            </button>
            <button className="slot">
              <span className="dt">
                <b>19</b>
                <small>Dec</small>
              </span>
              <span>
                <h3>JavaScript from the ground up</h3>
                <p>Yacine Merabet, 8 weeks</p>
              </span>
              <span className="when">In 6 days</span>
            </button>
            <button className="slot">
              <span className="dt">
                <b>22</b>
                <small>Dec</small>
              </span>
              <span>
                <h3>Data analysis with Python</h3>
                <p>Samira Khelif, 6 weeks</p>
              </span>
              <span className="when">In 9 days</span>
            </button>
            <button className="slot">
              <span className="dt">
                <b>26</b>
                <small>Dec</small>
              </span>
              <span>
                <h3>Node and Express APIs</h3>
                <p>Yacine Merabet, 10 weeks</p>
              </span>
              <span className="when">In 13 days</span>
            </button>
            <button className="slot">
              <span className="dt">
                <b>31</b>
                <small>Dec</small>
              </span>
              <span>
                <h3>Interface design studio</h3>
                <p>Karim Ouali, 8 weeks</p>
              </span>
              <span className="when">In 18 days</span>
            </button>
          </div>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <h2>Popular right now</h2>
              <p>The courses students rate highest, with places still open.</p>
            </div>
            <button className="btn ghost sm">See all courses</button>
          </div>
          <div className="grid">
            <button className="card click">
              <span style={{ position: "relative", display: "block" }}>
                <span className="art" aria-hidden="true">
                  <svg
                    viewBox="0 0 400 210"
                    preserveAspectRatio="xMidYMid slice"
                  >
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
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
                    </svg>
                    22 Dec
                  </span>
                  <span>
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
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
                  <svg
                    viewBox="0 0 400 210"
                    preserveAspectRatio="xMidYMid slice"
                  >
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
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
                    </svg>
                    19 Dec
                  </span>
                  <span>
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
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
                  <svg
                    viewBox="0 0 400 210"
                    preserveAspectRatio="xMidYMid slice"
                  >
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
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
                    </svg>
                    31 Dec
                  </span>
                  <span>
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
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
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <h2>How a place works</h2>
              <p>
                Every enrollment moves through the same four steps, and you can
                see where you are at any time.
              </p>
            </div>
          </div>
          <div className="steps">
            <div>
              <b>1</b>
              <h3>Choose</h3>
              <p>
                Compare level, price and start date, then read what past
                students said.
              </p>
            </div>
            <div>
              <b>2</b>
              <h3>Enroll</h3>
              <p>
                Reserve your place. Your enrollment shows as pending until the
                school confirms it.
              </p>
            </div>
            <div>
              <b>3</b>
              <h3>Learn</h3>
              <p>
                Once confirmed, your course becomes active and you follow it
                week by week.
              </p>
            </div>
            <div>
              <b>4</b>
              <h3>Review</h3>
              <p>
                When you finish, rate the course and your instructor to help the
                next student.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <h2>Taught by people who do the work</h2>
            </div>
          </div>
          <div className="ppl">
            <div className="person">
              <span className="av md">YM</span>
              <div>
                <h3>Yacine Merabet</h3>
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
                <p>
                  Ten years building web products. Teaches JavaScript and Node
                  the slow, clear way.
                </p>
              </div>
            </div>
            <div className="person">
              <span className="av md">SK</span>
              <div>
                <h3>Samira Khelif</h3>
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
                <p>
                  Data analyst turned teacher. Believes every chart should
                  answer one question.
                </p>
              </div>
            </div>
            <div className="person">
              <span className="av md">KO</span>
              <div>
                <h3>Karim Ouali</h3>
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
                <p>Product designer. Runs the design studio track.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <h2>From the blog</h2>
              <p>Short, practical reading from our instructors.</p>
            </div>
            <button className="btn ghost sm">All posts</button>
          </div>
          <div className="grid">
            <button className="card click post-card">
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
              <span className="body">
                <span className="dom">10 Dec 2026</span>
                <h3>How to read an error message</h3>
                <p>
                  Most beginners treat an error as a verdict. It is closer to a
                  note from a colleague who is pointing at the exact line.
                </p>
                <span className="meta">
                  <span>
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
                    </svg>
                    42
                  </span>
                </span>
              </span>
            </button>
            <button className="card click post-card">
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
              <span className="body">
                <span className="dom">4 Dec 2026</span>
                <h3>Why we start every course with a small project</h3>
                <p>
                  Slides feel productive. A project shows what you actually
                  understood.
                </p>
                <span className="meta">
                  <span>
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
                    </svg>
                    31
                  </span>
                </span>
              </span>
            </button>
            <button className="card click post-card">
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
              <span className="body">
                <span className="dom">26 Nov 2026</span>
                <h3>Choosing your first programming language</h3>
                <p>
                  The best first language is the one you will still be using in
                  three months.
                </p>
                <span className="meta">
                  <span>
                    <svg
                      className="i sm"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
                    </svg>
                    58
                  </span>
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
