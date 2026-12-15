import { useQuery } from "@tanstack/react-query";
import { getAllBlogs } from "../../services/apiBlogs";

export const useBlogs = () => {
  const { data: blogs, isPending } = useQuery({
    queryKey: ["blogs"],
    queryFn: getAllBlogs,
  });

  return { blogs, isPending };
};
