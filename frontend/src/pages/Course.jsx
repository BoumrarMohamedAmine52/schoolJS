import CorseFeedbacks from "../features/courses/CorseFeedbacks";
import CourseContent from "../features/courses/CourseContent";
import CourseInstructorCard from "../features/courses/CourseInstructorCard";
import CourseRatingsCard from "../features/courses/CourseRatingsCard";
import CourseSidebar from "../features/courses/CourseSidebar";
import CourseShareExperience from "../ui/CourseShareExperience";

function Course() {
  return (
    <div className="wrap pad">
      <button className="crumb">
        <svg className="i sm" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
        All courses
      </button>
      <div className="cd">
        <div>
          <div className="cd-hero">
            <span className="art" aria-hidden="true"></span>
          </div>
          <div className="chips-row">
            <span className="chip">Data & AI</span>
            <span className="chip">Beginner</span>
          </div>
          <h1>Data analysis with Python</h1>
          <p className="lead">
            Clean messy spreadsheets, find patterns and explain them. No maths
            background needed.
          </p>
          <CourseContent />
          <CourseInstructorCard />
          <CourseRatingsCard />
          <CorseFeedbacks />
          <CourseShareExperience />
        </div>
        <CourseSidebar />
      </div>
    </div>
  );
}

export default Course;
