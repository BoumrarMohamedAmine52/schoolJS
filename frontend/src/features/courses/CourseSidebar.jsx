function CourseSidebar() {
  return (
    <>
      <aside className="side" aria-label="Enrollment">
        <div className="price">$150</div>
        <dl>
          <div>
            <dt>
              <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
              </svg>
              Starts
            </dt>
            <dd>22 Dec 2026</dd>
          </div>
          <div>
            <dt>
              <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />
              </svg>
              Duration
            </dt>
            <dd>6 weeks</dd>
          </div>
          <div>
            <dt>
              <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3V4zM5 17a3 3 0 013-3h10" />
              </svg>
              Level
            </dt>
            <dd>Beginner</dd>
          </div>
          <div>
            <dt>
              <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
              </svg>
              Rating
            </dt>
            <dd>4.9 (2)</dd>
          </div>
        </dl>
        <button className="btn pop-btn block">Enroll in this course</button>
        <p
          style={{
            color: "var(--ink3)",
            fontSize: 13.5,
            marginTop: 12,
            textAlign: "center",
          }}
        >
          In 9 days until the first class.
        </p>
      </aside>
    </>
  );
}

export default CourseSidebar;
