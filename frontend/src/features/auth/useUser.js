import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../services/apiAuth";

export const useUser = () => {
  const { data: user, isPending } = useQuery({
    queryKey: ["me"],
    queryFn: getCurrentUser,
    staleTime: 5 * 60 * 1000, // don't re-ask the server on every render
  });

  return { user, isPending, isLoggedIn: !!user };
};
