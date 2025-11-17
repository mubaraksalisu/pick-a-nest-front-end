import { AxiosResponse } from "axios";
import apiClient from "./apiClient";

export interface UserData {
  _id: string;
  firstName: string;
  lastname: string;
  email: string;
  password: string;
  role: string;
  phone: string;
  active: boolean;
  imageUrl: string;
}

export type MutationResult = {
  data: UserData;
  response: AxiosResponse<UserData>;
};

class User {
  endPoint = "/users";

  create = (user: UserData): Promise<MutationResult> => {
    return apiClient
      .post<UserData>(this.endPoint, user)
      .then((response: AxiosResponse<UserData>) => {
        return {
          data: response.data,
          response: response,
        };
      });
  };
}

export default new User();
