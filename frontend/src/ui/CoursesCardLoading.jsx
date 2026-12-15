function CoursesCardLoading() {
  return (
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
  );
}

export default CoursesCardLoading;
