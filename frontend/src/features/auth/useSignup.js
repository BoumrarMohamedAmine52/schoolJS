import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signUp } from "../../services/apiAuth";
import { useNavigate } from "react-router";

export const useLogin = () => {
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { mutate: signup, isPending } = useMutation({
    mutationFn: signUp,
    onSuccess: (user) => {
      qc.setQueryData(["user"], user);
      navigate("/home", { replace: true });
    },
  });

  return { signup, isPending };
};
