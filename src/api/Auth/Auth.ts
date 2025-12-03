import { LoginDataProps } from "../../utils/props/Login";
import axiosClient from "../axiosClient";

const AuthApi = {
  login: ({ userid, password, name }: LoginDataProps) => {
    const url = `auth/login`;
    return axiosClient.post(url, {
      userid,
      password,
      name,
    });
  },
};

export default AuthApi;
