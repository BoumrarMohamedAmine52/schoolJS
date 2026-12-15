import { useQuery } from "@tanstack/react-query";
import { getUser } from "../../services/apiCourses";

export const useCourse = (id) => {
  const {
    data: course,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["course", id],
    queryFn: (id) => getUser(id),
  });

  return { course, isPending, isError };
};
