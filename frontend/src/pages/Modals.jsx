function Modals() {
  return (
    <div className="wrap">
      <div className="scrim static">
        <div className="modal" role="dialog" aria-modal="true">
          <h2>Reserve your place</h2>
          <p>
            Data analysis with Python starts on 22 Dec 2026 and runs for 6
            weeks.
          </p>
          <div className="note warn">
            <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" />
            </svg>
            <span>
              Your enrollment will be <b>pending</b> until the school confirms
              it. You will not be charged before then.
            </span>
          </div>
          <div className="btns">
            <button className="btn ghost">Cancel</button>
            <button className="btn">Confirm enrollment</button>
          </div>
        </div>
      </div>
      <div className="scrim static">
        <div className="modal" role="dialog" aria-modal="true">
          <h2>Review this course</h2>
          <p>Data analysis with Python</p>
          <div className="field">
            <label>Course rating</label>
            <div
              className="starin"
              role="radiogroup"
              aria-label="Course rating"
            >
              <button
                type="button"
                role="radio"
                aria-checked="false"
                aria-label="1 star"
                className="on"
              >
                <svg className="i fill" viewBox="0 0 24 24">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked="false"
                aria-label="2 star"
                className="on"
              >
                <svg className="i fill" viewBox="0 0 24 24">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked="false"
                aria-label="3 star"
                className="on"
              >
                <svg className="i fill" viewBox="0 0 24 24">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked="true"
                aria-label="4 star"
                className="on"
              >
                <svg className="i fill" viewBox="0 0 24 24">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked="false"
                aria-label="5 star"
                className=""
              >
                <svg className="i fill" viewBox="0 0 24 24">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="field">
            <label>
              Instructor rating{" "}
              <span className="muted" style={{ fontWeight: 400 }}>
                (optional)
              </span>
            </label>
            <div
              className="starin"
              role="radiogroup"
              aria-label="Instructor rating"
            >
              <button
                type="button"
                role="radio"
                aria-checked="false"
                aria-label="1 star"
                className="on"
              >
                <svg className="i fill" viewBox="0 0 24 24">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked="false"
                aria-label="2 star"
                className="on"
              >
                <svg className="i fill" viewBox="0 0 24 24">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked="false"
                aria-label="3 star"
                className="on"
              >
                <svg className="i fill" viewBox="0 0 24 24">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked="false"
                aria-label="4 star"
                className="on"
              >
                <svg className="i fill" viewBox="0 0 24 24">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked="true"
                aria-label="5 star"
                className="on"
              >
                <svg className="i fill" viewBox="0 0 24 24">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="field">
            <label htmlFor="fbt">
              Your comment{" "}
              <span className="muted" style={{ fontWeight: 400 }}>
                (optional)
              </span>
            </label>
            <textarea
              id="fbt"
              className="inp"
              placeholder="What worked well? What would you change?"
            />
          </div>
          <div className="btns">
            <button className="btn ghost">Cancel</button>
            <button className="btn">Publish review</button>
          </div>
        </div>
      </div>
      <div className="scrim static">
        <div className="modal" role="dialog" aria-modal="true">
          <h2>New course</h2>
          <p>These fields match the course model on the server.</p>
          <div className="field">
            <label htmlFor="ct">Title</label>
            <input
              id="ct"
              className="inp bad"
              type="text"
              defaultValue=""
              placeholder=""
            />
            <span className="err" role="alert">
              <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 8v5M12 16.5v.5M10.3 3.9L2.5 18a2 2 0 001.7 3h15.6a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
              </svg>
              A course needs a title.
            </span>
          </div>
          <div className="row2">
            <div className="field">
              <label htmlFor="ci">Instructor</label>
              <select id="ci" className="inp">
                <option>Yacine Merabet</option>
                <option>Samira Khelif</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="cdm">Domain</label>
              <select id="cdm" className="inp">
                <option>Web development</option>
                <option>Data & AI</option>
                <option>Design</option>
              </select>
            </div>
          </div>
          <div className="row2">
            <div className="field">
              <label htmlFor="cl">Level</label>
              <select id="cl" className="inp">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="cpr">Price (USD)</label>
              <input
                id="cpr"
                className="inp"
                type="number"
                defaultValue=""
                placeholder=""
              />
            </div>
          </div>
          <div className="row2">
            <div className="field">
              <label htmlFor="cs">Start date</label>
              <input
                id="cs"
                className="inp"
                type="date"
                defaultValue=""
                placeholder=""
              />
            </div>
            <div className="field">
              <label htmlFor="cw">Duration (weeks)</label>
              <input
                id="cw"
                className="inp"
                type="number"
                defaultValue=""
                placeholder=""
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="cde">Description</label>
            <textarea id="cde" className="inp" />
          </div>
          <div className="field">
            <label htmlFor="cc">What students learn</label>
            <textarea id="cc" className="inp" />
            <span className="hint">One item per line.</span>
          </div>
          <div className="btns">
            <button className="btn ghost">Cancel</button>
            <button className="btn">Create course</button>
          </div>
        </div>
      </div>
      <div className="scrim static">
        <div className="modal" role="dialog" aria-modal="true">
          <h2>Delete this review?</h2>
          <p>This cannot be undone.</p>
          <div className="btns">
            <button className="btn ghost">Cancel</button>
            <button className="btn danger">Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modals;
