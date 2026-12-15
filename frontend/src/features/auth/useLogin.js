import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logIn } from "../../services/apiAuth";
import { useNavigate } from "react-router";

export const useLogin = () => {
  const qc = useQueryClient();
  const navigate = useNavigate();

  const { mutate: login, isPending } = useMutation({
    mutationFn: ({ email, password }) => logIn({ email, password }),
    onSuccess: (user) => {
      qc.setQueryData(["user"], user);
      navigate("/home", { replace: true });
    },
  });

  return { login, isPending };
};
