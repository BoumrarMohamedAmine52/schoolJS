function Blog() {
  return (
    <div className="wrap">
      <article className="read" style={{ paddingTop: 36 }}>
        <button className="crumb">
          <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          All posts
        </button>
        <h1>How to read an error message</h1>
        <p style={{ color: "var(--ink3)" }}>10 December 2026</p>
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
        <div className="prose">
          <p>
            Most beginners treat an error as a verdict. It is closer to a note
            from a colleague who is pointing at the exact line.
          </p>
          <p>
            Start at the top, find the first line that mentions your own file,
            and read that line twice. The message names what the computer
            expected and what it found instead.
          </p>
          <p>
            Write down what you think it means before you change anything. If
            your guess was wrong, you just learned something. If it was right,
            you fixed it in a minute.
          </p>
        </div>
        <div className="row-inline" style={{ gap: 12, marginTop: 28 }}>
          <button className="like" aria-pressed="false">
            <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
            </svg>
            42
          </button>
          <button className="btn ghost sm">
            <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4" />
            </svg>
            Edit post (admin only)
          </button>
        </div>
      </article>
    </div>
  );
}

export default Blog;
