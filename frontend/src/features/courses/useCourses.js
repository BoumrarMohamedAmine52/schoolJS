import { useQuery } from "@tanstack/react-query";
import { getAllCourses } from "../../services/apiCourses";

export const useCourses = () => {
  const { docs: courses, isPending } = useQuery({
    queryKey: ["courses"],
    queryFn: getAllCourses,
  });

  return { courses, isPending };
};
