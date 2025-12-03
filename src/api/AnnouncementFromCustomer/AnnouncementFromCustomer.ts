import axiosClient from "../axiosClient";

const AnnouncementWithCustomerApi = {
  getAnnouncementFromCustomerList: (
    page: number,
    data: Object,
    sort?: Object
  ) => {
    const url = `announcement-from-customer/get-announcement-from-customer-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  addAnnouncementFromCustomer: (data: Object) => {
    const url = `announcement-from-customer/add-announcement-from-customer`;
    return axiosClient.post(url, data);
  },
  updateAnnouncementFromCustomer: (data: Object) => {
    const url = `announcement-from-customer/update-announcement-from-customer`;
    return axiosClient.post(url, data);
  },
  removeAnnouncementFromCustomer: (id: string) => {
    const url = `announcement-from-customer/remove-announcement-from-customer?ID=${id}`;
    return axiosClient.put(url);
  },
  getAttachmentFileAnnouncementFromCustomerList: (data: Object) => {
    const url = `announcement-from-customer/get-attachment-file-announcement-from-customer-list`;
    return axiosClient.post(url, data);
  },
  uploadFileAnnouncementFromCustomer: (data: Object) => {
    const url = `announcement-from-customer/upload-file-announcement-from-customer`;
    return axiosClient.post(url, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  moveOnAttachmentFileAnnouncementFromCustomer: (data: Object) => {
    const url = `announcement-from-customer/move-on-attachment-file-announcement-from-customer`;
    return axiosClient.post(url, data);
  },
  removeAttachmentFileAnnouncementFromCustomer: (
    id: string,
    idAnnouncementFromCustomer: string
  ) => {
    const url = `announcement-from-customer/remove-attachment-file-announcement-from-customer?ID=${id}&ID_Announcement_From_Customer=${idAnnouncementFromCustomer}`;
    return axiosClient.put(url);
  },
  sendMailAnnouncementFromCustomer: (data: any) => {
    const url = `announcement-from-customer/send-mail-announcement-from-customer`;
    return axiosClient.post(url, data);
  },
};

export default AnnouncementWithCustomerApi;
