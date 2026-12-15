function FeedbacksSectionCard({ feedback }) {
  return (
    <div className="person">
      <span className="av md">{feedback.profilePic}</span>
      <div>
        <h3>{feedback.fullname}</h3>
        <span className="rate">
          <svg className="i sm fill" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
          </svg>
          {feedback.rating}
        </span>
        <p>{feedback.content}</p>
      </div>
    </div>
  );
}

export default FeedbacksSectionCard;
