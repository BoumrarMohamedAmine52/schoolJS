import BlogCard from "../../ui/BlogCard";
import { useBlogs } from "../Blogs/useBlogs";

// const blogs = [
//   {
//     date: "10 Dec 2026",
//     title: "How to read an error message",
//     description:
//       "Most beginners treat an error as a verdict. It is closer to a note from a colleague who is pointing at the exact line.",
//     likes: 42,
//   },
//   {
//     date: "4 Dec 2026",
//     title: "Why we start every course with a small project",
//     description:
//       "Slides feel productive. A project shows what you actually understood.",
//     likes: 31,
//   },
//   {
//     date: "26 Nov 2026",
//     title: "Choosing your first programming language",
//     description:
//       "The best first language is the one you will still be using in three months.",
//     likes: 58,
//   },
// ];

function BlogsSection() {
  const { blogs, isPending, isError } = useBlogs();
  console.log("blogs", blogs);

  if (isPending) return <p>Loading...</p>;
  if (isError) return null;
  if (!blogs?.length) return null;

  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-h">
          <div>
            <h2>From the blog</h2>
            <p>Short, practical reading from our instructors.</p>
          </div>
          <button className="btn ghost sm">All posts</button>
        </div>
        <div className="grid">
          {blogs.map((blog) => (
            <BlogCard blog={blog} key={blog.title.split(" ").join("-")} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogsSection;
