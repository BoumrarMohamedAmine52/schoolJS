import BlogCard from "../ui/BlogCard";

const blogs = [
  {
    date: "10 Dec 2026",
    title: "How to read an error message",
    description:
      "Most beginners treat an error as a verdict. It is closer to a note from a colleague who is pointing at the exact line.",
    likes: 42,
  },
  {
    date: "4 Dec 2026",
    title: "Why we start every course with a small project",
    description:
      "Slides feel productive. A project shows what you actually understood.",
    likes: 31,
  },
  {
    date: "26 Nov 2026",
    title: "Choosing your first programming language",
    description:
      "The best first language is the one you will still be using in three months.",
    likes: 58,
  },
  {
    date: "10 Dec 2026",
    title: "How to read an error message11111",
    description:
      "Most beginners treat an error as a verdict. It is closer to a note from a colleague who is pointing at the exact line.",
    likes: 42,
  },
  {
    date: "4 Dec 2026",
    title: "Why we start every course with a small project11111111",
    description:
      "Slides feel productive. A project shows what you actually understood.",
    likes: 31,
  },
  {
    date: "26 Nov 2026",
    title: "Choosing your first programming language111111",
    description:
      "The best first language is the one you will still be using in three months.",
    likes: 58,
  },
];

function Blogs() {
  return (
    <div className="wrap">
      <div className="page-h">
        <h1>Blog</h1>
        <p>Notes on learning, teaching and the work.</p>
      </div>
      <BlogCard blog={blogs[0]} first={true} />

      <div className="grid">
        {blogs.map((blog, i) => (i !== 0 ? <BlogCard blog={blog} /> : ""))}
      </div>
      <div style={{ height: 72 }} />
    </div>
  );
}

export default Blogs;
