import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../services/apiAuth";

export const useUser = () => {
  const { data: user, isPending } = useQuery({
    queryKey: ["me"],
    queryFn: () => getCurrentUser(),
  });

  return { user, isPending };
};
