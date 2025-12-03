import axiosClient from "../axiosClient";

const MailSettingApi = {
  getInfoDepartment: () => {
    const url = `mail-setting/get-info-department`;
    return axiosClient.get(url);
  },
  getInfoUserName: (data: Object) => {
    const url = `mail-setting/get-info-user-name`;
    return axiosClient.post(url, data);
  },
  getMailSetting: (page: number, data?: Object, sort?: Object) => {
    const url = `mail-setting/get-mail-setting?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  addMailSetting: (data: any) => {
    const url = `mail-setting/add-mail-setting`;
    return axiosClient.post(url, data);
  },
  editMailSetting: (data: any) => {
    const url = `mail-setting/edit-mail-setting`;
    return axiosClient.post(url, data);
  },
  removeMailSetting: (UserID: string, Module: string) => {
    const url = `mail-setting/remove-mail-setting?UserID=${UserID}&Module=${Module}`;
    return axiosClient.delete(url);
  },
};

export default MailSettingApi;
