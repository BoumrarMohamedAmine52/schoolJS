function CourseCard({ course }) {
  return (
    <button className="card click">
      <span style={{ position: "relative", display: "block" }}>
        <span className="art" aria-hidden="true"></span>
        <span
          className="chip"
          style={{
            position: "absolute",
            left: 12,
            top: 12,
            background: "var(--surface)",
          }}
        >
          {course.level}
        </span>
      </span>
      <span className="body">
        <span className="dom">{course.domain}</span>
        <h3>{course.title}</h3>
        <span className="by">
          <span className="av ">{course.profilePic}</span>
          {course.instructor}
        </span>
        <span className="meta">
          <span>
            <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
            </svg>
            {course.startDate}
          </span>
          <span>
            <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />
            </svg>
            {course.duration} weeks
          </span>
        </span>
        <span className="foot">
          <span className="price">${course.price}</span>
          <span className="rate">
            <svg className="i sm fill" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
            </svg>
            {course.price}
          </span>
        </span>
      </span>
    </button>
  );
}

export default CourseCard;
