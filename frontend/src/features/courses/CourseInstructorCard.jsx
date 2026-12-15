function CourseInstructorCard() {
  return (
    <>
      <h2>Your instructor</h2>
      <div className="tbox">
        <span className="av md">SK</span>
        <div>
          <h3 style={{ fontSize: 20 }}>Samira Khelif</h3>
          <span className="rate">
            <svg className="i sm fill" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
            </svg>
            4.9 instructor rating
          </span>
          <p>
            Data analyst turned teacher. Believes every chart should answer one
            question.
          </p>
        </div>
      </div>
    </>
  );
}

export default CourseInstructorCard;
