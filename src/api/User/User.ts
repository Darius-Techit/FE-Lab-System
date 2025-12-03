import { IUserForm } from "../../interface/User";
import axiosClient from "../axiosClient";

const UserApi = {
  getInfoDepartment: () => {
    const url = `user/get-info-department`;
    return axiosClient.get(url);
  },
  getInfoPermission: () => {
    const url = `user/get-info-permission`;
    return axiosClient.get(url);
  },
  getInfoUserName: (data: Object) => {
    const url = `user/get-info-user-name`;
    return axiosClient.post(url, data);
  },
  getLeaderManager: (userID: string) => {
    const url = `user/get-leader-manager?UserID=${userID}`;
    return axiosClient.get(url);
  },
  getUser: (page: number, data?: Object, sort?: Object) => {
    const url = `user/get-user?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  addUser: (data: IUserForm) => {
    const url = `user/add-user`;
    return axiosClient.post(url, data);
  },
  editUser: (data: IUserForm) => {
    const url = `user/edit-user`;
    return axiosClient.post(url, data);
  },
  removeUser: (idAccount: string) => {
    const url = `user/remove-user?idAccount=${idAccount}`;
    return axiosClient.delete(url);
  },
};

export default UserApi;
