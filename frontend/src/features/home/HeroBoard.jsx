function HeroBoard() {
  return (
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
  );
}

export default HeroBoard;
