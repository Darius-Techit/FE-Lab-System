import axiosClient from "../axiosClient";

const AlignmentWithCustomerApi = {
  getAlignmentWithCustomerList: (page: number, data: Object, sort?: Object) => {
    const url = `alignment-with-customer/get-alignment-with-customer-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  addAlignmentWithCustomer: (data: Object) => {
    const url = `alignment-with-customer/add-alignment-with-customer`;
    return axiosClient.post(url, data);
  },
  updateAlignmentWithCustomer: (data: Object) => {
    const url = `alignment-with-customer/update-alignment-with-customer`;
    return axiosClient.post(url, data);
  },
  removeAlginmentWithCustomer: (id: string) => {
    const url = `alignment-with-customer/remove-alignment-with-customer?ID=${id}`;
    return axiosClient.put(url);
  },
  getAttachmentFileAlignmentWithCustomerList: (data: Object) => {
    const url = `alignment-with-customer/get-attachment-file-alignment-with-customer-list`;
    return axiosClient.post(url, data);
  },
  uploadFileAlginmentWithCustomer: (data: Object) => {
    const url = `alignment-with-customer/upload-file-alignment-with-customer`;
    return axiosClient.post(url, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  moveOnAttachmentFileAlginmentWithCustomer: (data: Object) => {
    const url = `alignment-with-customer/move-on-attachment-file-alignment-with-customer`;
    return axiosClient.post(url, data);
  },
  removeAttachmentFileAlginmentWithCustomer: (
    id: string,
    idAlignmentWithCustomer: string
  ) => {
    const url = `alignment-with-customer/remove-attachment-file-alignment-with-customer?ID=${id}&ID_Alignment_With_Customer=${idAlignmentWithCustomer}`;
    return axiosClient.put(url);
  },
  sendMailAlignmentWithCustomer: (data: any) => {
    const url = `alignment-with-customer/send-mail-alignment-with-customer`;
    return axiosClient.post(url, data);
  },
};

export default AlignmentWithCustomerApi;
