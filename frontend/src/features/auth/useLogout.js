import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { logOut } from "../../services/apiAuth";

export const useLogout = () => {
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { mutate: logout, isPending } = useMutation({
    mutationFn: logOut,
    onSuccess: () => {
      qc.clear();
      qc.setQueryData(["me"], null);
      navigate("/home", { replace: true });
    },
  });

  return { logout, isPending };
};
