import CourseCard from "../../ui/CourseCard";
import CoursesCardLoading from "../../ui/CoursesCardLoading";
import { useCourses } from "../courses/useCourses";

// const courses = [
//   {
//     level: "Beginner",
//     domain: "Data & AI",
//     title: "Data analysis with Python",
//     instructor: "Samira Khelif",
//     profilePic: "SK",
//     start: "22 Dec",
//     duration: 6,
//     price: 150,
//     rating: 4.9,
//   },
//   {
//     level: "Beginner",
//     domain: "Web development",
//     title: "JavaScript from the ground up",
//     instructor: "Yacine Merabet",
//     profilePic: "YM",
//     start: "19 Dec",
//     duration: 8,
//     price: 120,
//     rating: 4.8,
//   },
//   {
//     level: "Intermediate",
//     domain: "Design",
//     title: "Interface design studio",
//     instructor: "Karim Ouali",
//     profilePic: "KO",
//     start: "31 Dec",
//     duration: 8,
//     price: 160,
//     rating: 4.7,
//   },
// ];

function CoursesSection() {
  const { courses, isPending, isError } = useCourses;

  console.log(courses);

  if (isPending) return <CoursesCardLoading />;
  if (isError) return null;
  if (!courses?.length) return null;

  return (
    <section className="sec tight">
      <div className="wrap">
        <div className="sec-h">
          <div>
            <h2>Popular right now</h2>
            <p>The courses students rate highest, with places still open.</p>
          </div>
          <button className="btn ghost sm">See all courses</button>
        </div>
        <div className="grid">
          {courses?.map((course) => (
            <CourseCard
              course={course}
              key={course.title.split(" ").join("-")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CoursesSection;
