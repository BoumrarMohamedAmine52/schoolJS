import { useQuery } from "@tanstack/react-query";
import { getAllCourses } from "../../services/apiCourses";

export const useCourses = () => {
  const {
    data: courses,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getAllCourses,
  });

  return { courses, isPending, isError };
};
