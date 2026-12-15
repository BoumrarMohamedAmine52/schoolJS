import { useQuery } from "@tanstack/react-query";
import { getBlog } from "../../services/apiBlogs";

export const useBlogs = (id) => {
  const {
    data: blog,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["blogs"],
    queryFn: (id) => getBlog(id),
  });

  return { blog, isPending, isError };
};
