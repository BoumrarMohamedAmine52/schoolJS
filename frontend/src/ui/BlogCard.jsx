function BlogCard({ blog, first = false }) {
  if (first) {
    return (
      <button className="card click feat">
        <span className="art" aria-hidden="true"></span>
        <span className="body">
          <span className="chip" style={{ alignSelf: "flex-start" }}>
            Latest
          </span>
          <h3>{blog.title}</h3>
          <p style={{ color: "var(--ink2)" }}>{blog.description}</p>
          <span className="meta">
            <span>{blog.date}</span>
            <span>
              <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
              </svg>
              {blog.likes}
            </span>
          </span>
        </span>
      </button>
    );
  }
  return (
    <button className="card click post-card">
      <span className="art" aria-hidden="true"></span>
      <span className="body">
        <span className="dom">{blog.date}</span>
        <h3>{blog.title}</h3>
        <p>{blog.description}</p>
        <span className="meta">
          <span>
            <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
            </svg>
            {blog.likes}
          </span>
        </span>
      </span>
    </button>
  );
}

export default BlogCard;
