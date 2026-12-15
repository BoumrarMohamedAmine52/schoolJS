function HeroDef() {
  return (
    <div>
      <h1>Courses with a start date, a teacher and a finish line.</h1>
      <p className="lede">
        Pick a course, reserve your place, and learn in a small group with an
        instructor who reads your work.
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
  );
}

export default HeroDef;
