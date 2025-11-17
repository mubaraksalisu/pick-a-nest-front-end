import apiClient from "./apiClient";

export interface LoginData {
  email: string;
  password: string;
}

class Auth {
  endPoint = "/auth";

  login = (data: LoginData): Promise<string> =>
    apiClient.post(this.endPoint, data).then((response) => response.data);
}

export default new Auth();
