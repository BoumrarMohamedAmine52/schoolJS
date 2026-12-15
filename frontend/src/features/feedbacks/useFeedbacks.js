import { useQuery } from "@tanstack/react-query";
import { getAllFeedbacks } from "../../services/apiFeedbacks";

export const useFeedbacks = () => {
  const { data: feedbacks, isPending } = useQuery({
    queryKey: ["feedbacks"],
    queryFn: getAllFeedbacks,
  });

  return { feedbacks, isPending };
};
