import { useMutation, useQueryClient } from "@tanstack/react-query";
import authServices, { LoginData } from "../services/authServices";

const useLoginUser = () => {
  const queryClient = useQueryClient();

  return useMutation<string, Error, LoginData>({
    mutationFn: authServices.login,
    onSuccess(resData) {
      localStorage.setItem("x-auth-token", resData);
      queryClient.invalidateQueries({
        queryKey: ["user"],
      });

      // Redirect to home page
    },
    onError: (error) => {
      console.error("Login Error", error);
    },
  });
};

export default useLoginUser;
