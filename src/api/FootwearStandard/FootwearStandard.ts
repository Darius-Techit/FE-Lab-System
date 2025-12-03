import axiosClient from "../axiosClient";

const FootwearStandardApi = {
  getFootwearStandardList: (page: number, data: Object, sort?: Object) => {
    const url = `footwear-standard/get-footwear-standard-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  addFootwearStandard: (data: Object) => {
    const url = `footwear-standard/add-footwear-standard`;
    return axiosClient.post(url, data);
  },
  updateFootwearStandard: (data: Object) => {
    const url = `footwear-standard/update-footwear-standard`;
    return axiosClient.post(url, data);
  },
  removeFootwearStandard: (documentID: string) => {
    const url = `footwear-standard/remove-footwear-standard?Document_ID=${documentID}`;
    return axiosClient.put(url);
  },
  importDataFootwearStandard: (data: Object) => {
    const url = `footwear-standard/import-data-footwear-standard`;
    return axiosClient.post(url, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  updatedContentsFootwearStandard: (data: Object) => {
    const url = `footwear-standard/updated-contents-footwear-standard`;
    return axiosClient.post(url, data);
  },
  getAttachmentFileFootwearStandardList: (data: Object) => {
    const url = `footwear-standard/get-attachment-file-footwear-standard-list`;
    return axiosClient.post(url, data);
  },
  uploadFileFootwearStandard: (data: Object) => {
    const url = `footwear-standard/upload-file-footwear-standard`;
    return axiosClient.post(url, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  moveOnAttachmentFileFootwearStandard: (data: Object) => {
    const url = `footwear-standard/move-on-attachment-file-footwear-standard`;
    return axiosClient.post(url, data);
  },
  removeAttachmentFileFootwearStandard: (id: string, documentID: string) => {
    const url = `footwear-standard/remove-attachment-file-footwear-standard?ID=${id}&Document_ID=${documentID}`;
    return axiosClient.put(url);
  },
  sentMailFootwearStandard: (data: any) => {
    const url = `footwear-standard/send-mail-footwear-standard`;
    return axiosClient.post(url, data);
  },
};

export default FootwearStandardApi;
