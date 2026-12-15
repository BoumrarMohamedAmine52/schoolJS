import CourseCard from "../ui/CourseCard";

const courses = [
  {
    level: "Beginner",
    domain: "Data & AI",
    title: "Data analysis with Python",
    instructor: "Samira Khelif",
    profilePic: "SK",
    start: "22 Dec",
    duration: 6,
    price: 150,
    rating: 4.9,
  },
  {
    level: "Beginner",
    domain: "Web development",
    title: "JavaScript from the ground up",
    instructor: "Yacine Merabet",
    profilePic: "YM",
    start: "19 Dec",
    duration: 8,
    price: 120,
    rating: 4.8,
  },
  {
    level: "Intermediate",
    domain: "Design",
    title: "Interface design studio",
    instructor: "Karim Ouali",
    profilePic: "KO",
    start: "31 Dec",
    duration: 8,
    price: 160,
    rating: 4.7,
  },
  {
    level: "Beginner",
    domain: "Data & AI",
    title: "Data analysis with Python 1",
    instructor: "Samira Khelif",
    profilePic: "SK",
    start: "22 Dec",
    duration: 6,
    price: 150,
    rating: 4.9,
  },
  {
    level: "Beginner",
    domain: "Web development",
    title: "JavaScript from the ground up 1",
    instructor: "Yacine Merabet",
    profilePic: "YM",
    start: "19 Dec",
    duration: 8,
    price: 120,
    rating: 4.8,
  },
  {
    level: "Intermediate",
    domain: "Design",
    title: "Interface design studio 1",
    instructor: "Karim Ouali",
    profilePic: "KO",
    start: "31 Dec",
    duration: 8,
    price: 160,
    rating: 4.7,
  },
];

function Courses() {
  return (
    <div className="wrap">
      <div className="page-h">
        <h1>Courses</h1>
        <p>Find a course that fits your level and your calendar.</p>
      </div>
      <div className="bar">
        <label className="search">
          <svg className="i " viewBox="0 0 24 24" aria-hidden="true">
            <path d="M11 4a7 7 0 105.2 11.7l4 4 1.4-1.4-4-4A7 7 0 0011 4z" />
          </svg>
          <span className="sr">Search courses</span>
          <input placeholder="Search by title, topic or instructor" />
        </label>
        <label>
          <span className="sr">Sort by</span>
          <select className="sel" defaultValue="soon">
            <option value="soon">Starting soonest</option>
            <option value="rating">Highest rated</option>
            <option value="cheap">Lowest price</option>
          </select>
        </label>
      </div>
      <div className="fl" role="group" aria-label="Filters">
        <button className="chip on">All domains</button>
        <button className="chip">Web development</button>
        <button className="chip">Data & AI</button>
        <button className="chip">Design</button>
        <span style={{ width: 12 }} />
        <button className="chip on">Any level</button>
        <button className="chip">Beginner</button>
        <button className="chip">Intermediate</button>
        <button className="chip">Advanced</button>
      </div>
      <p className="count">6 courses</p>
      <div className="grid">
        {courses.map((course) => (
          <CourseCard course={course} key={course.title.split(" ").join("-")} />
        ))}
      </div>
      <div style={{ height: 72 }} />
    </div>
  );
}

export default Courses;
