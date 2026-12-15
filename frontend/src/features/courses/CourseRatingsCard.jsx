function CourseRatingsCard() {
  return (
    <>
      <h2>What students say</h2>
      <div className="revhead">
        <div>
          <div className="big">4.9</div>
          <span className="stars" role="img" aria-label="5 out of 5">
            <svg
              className="i fill "
              style={{ width: 18, height: 18 }}
              viewBox="0 0 24 24"
            >
              <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
            </svg>
            <svg
              className="i fill "
              style={{ width: 18, height: 18 }}
              viewBox="0 0 24 24"
            >
              <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
            </svg>
            <svg
              className="i fill "
              style={{ width: 18, height: 18 }}
              viewBox="0 0 24 24"
            >
              <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
            </svg>
            <svg
              className="i fill "
              style={{ width: 18, height: 18 }}
              viewBox="0 0 24 24"
            >
              <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
            </svg>
            <svg
              className="i fill "
              style={{ width: 18, height: 18 }}
              viewBox="0 0 24 24"
            >
              <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
            </svg>
          </span>
          <p style={{ color: "var(--ink2)", marginTop: 6, fontSize: 14 }}>
            2 reviews
          </p>
        </div>
        <div className="dist">
          <div>
            <span>5</span>
            <i>
              <b style={{ width: "100%" }} />
            </i>
            <span>2</span>
          </div>
          <div>
            <span>4</span>
            <i>
              <b style={{ width: "0%" }} />
            </i>
            <span>0</span>
          </div>
          <div>
            <span>3</span>
            <i>
              <b style={{ width: "0%" }} />
            </i>
            <span>0</span>
          </div>
          <div>
            <span>2</span>
            <i>
              <b style={{ width: "0%" }} />
            </i>
            <span>0</span>
          </div>
          <div>
            <span>1</span>
            <i>
              <b style={{ width: "0%" }} />
            </i>
            <span>0</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default CourseRatingsCard;
