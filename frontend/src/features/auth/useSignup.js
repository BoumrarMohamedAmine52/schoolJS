import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signUp } from "../../services/apiAuth";
import { useNavigate } from "react-router";

export const useSignup = () => {
  const qc = useQueryClient();
  const navigate = useNavigate();

  const {
    mutate: signup,
    isPending,
    error,
    isError,
  } = useMutation({
    mutationFn: signUp,
    onSuccess: (user) => {
      qc.setQueryData(["me"], user);
      navigate("/home", { replace: true });
    },
  });

  return { signup, isPending, error, isError };
};
