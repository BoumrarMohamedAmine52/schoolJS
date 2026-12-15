import BlogsSection from "../features/home/BlogsSection";
import CoursesSection from "../features/home/CoursesSection";
import FeedbacksSection from "../features/home/FeedbacksSection";
import HeroSection from "../features/home/HeroSection";
import HowSection from "../features/home/HowSection";

function HomePage() {
  return (
    <>
      <HeroSection />
      <CoursesSection />
      <HowSection />
      <FeedbacksSection />
      <BlogsSection />
    </>
  );
}

export default HomePage;
