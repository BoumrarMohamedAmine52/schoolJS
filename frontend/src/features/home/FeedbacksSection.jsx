import { useFeedbacks } from "../feedbacks/useFeedbacks";
import FeedbacksSectionCard from "./FeedbacksSectionCard";
import FeedbacksCardLoading from "../../ui/FeedbacksCardLoading";

// const feedbacks = [
//   {
//     profilePic: "YM",
//     fullname: "Yacine Merabet",
//     rating: 4.8,
//     content:
//       "Ten years building web products. Teaches JavaScript and Node the slow, clear way.",
//   },
//   {
//     profilePic: "SK",
//     fullname: "Samira Khelif",
//     rating: 4.9,
//     content:
//       "Data analyst turned teacher. Believes every chart should answer one question.",
//   },
//   {
//     profilePic: "KO",
//     fullname: "Karim Ouali",
//     rating: 4.6,
//     content: "Product designer. Runs the design studio track.",
//   },
// ];

function FeedbacksSection() {
  const { feedbacks, isPending, isError } = useFeedbacks();

  if (isPending) return <FeedbacksCardLoading />;
  if (isError) return null;
  if (!feedbacks?.length) return null;

  return (
    <section className="sec tight">
      <div className="wrap">
        <div className="sec-h">
          <div>
            <h2>Taught by people who do the work</h2>
          </div>
        </div>
        <div className="ppl">
          {feedbacks.map((feedback) => (
            <FeedbacksSectionCard
              feedback={feedback}
              key={feedback.fullname.split(" ").join("-")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeedbacksSection;
