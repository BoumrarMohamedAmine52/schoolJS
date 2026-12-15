import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router";
import { logIn } from "../../services/apiAuth";

export const useLogin = () => {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const from = useLocation().state?.from?.pathname || "/home"; // go back to where they came from

  const {
    mutate: login,
    isPending,
    error,
    isError,
  } = useMutation({
    mutationFn: logIn, // receives { email, password } directly
    onSuccess: (user) => {
      qc.setQueryData(["me"], user);
      navigate(from, { replace: true });
    },
  });

  return { login, isPending, error, isError };
};
