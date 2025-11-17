import { useMutation, useQueryClient } from "@tanstack/react-query";
import userServices, {
  MutationResult,
  UserData,
} from "../services/userServices";

// type MutationContext = {
//   headers: Record<string, string>;
// };

const useAddUser = () => {
  const queryClient = useQueryClient();

  return useMutation<MutationResult, Error, UserData>({
    mutationFn: userServices.create,
    onSuccess: (result) => {
      const headers = result.response.headers;
      if (headers) {
        const token = headers["x-auth-token"];
        localStorage.setItem("x-auth-token", token);
      }
      queryClient.invalidateQueries({ queryKey: ["user"] });

      // Redirect to home page
    },
    onError: (error) => {
      console.error(error);
    },
  });
};

export default useAddUser;
