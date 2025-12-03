import axiosClient from "../axiosClient";

const NationalMetrologyAccrediationBIS = {
  getBISList: (page: number, data: Object, sort?: Object) => {
    const url = `national-metrology-accrediation-bis/get-bis-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  addBIS: (data: Object) => {
    const url = `national-metrology-accrediation-bis/add-bis`;
    return axiosClient.post(url, data);
  },
  updateBIS: (data: Object) => {
    const url = `national-metrology-accrediation-bis/update-bis`;
    return axiosClient.post(url, data);
  },
  removeBIS: (id: string) => {
    const url = `national-metrology-accrediation-bis/remove-bis?ID=${id}`;
    return axiosClient.put(url);
  },
  getAttachmentFileBISList: (data: Object) => {
    const url = `national-metrology-accrediation-bis/get-attachment-file-bis-list`;
    return axiosClient.post(url, data);
  },
  uploadFileBIS: (data: Object) => {
    const url = `national-metrology-accrediation-bis/upload-file-bis`;
    return axiosClient.post(url, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  moveOnAttachmentFileBIS: (data: Object) => {
    const url = `national-metrology-accrediation-bis/move-on-attachment-file-bis`;
    return axiosClient.post(url, data);
  },
  removeAttachmentFileBIS: (
    id: string,
    idNationalMetrologyAccrediationCMA: string
  ) => {
    const url = `national-metrology-accrediation-bis/remove-attachment-file-bis?ID=${id}&ID_National_Metrology_Accrediation_BIS=${idNationalMetrologyAccrediationCMA}`;
    return axiosClient.put(url);
  },
  sendMailBIS: (data: any) => {
    const url = `national-metrology-accrediation-bis/send-mail-bis`;
    return axiosClient.post(url, data);
  },
};

export default NationalMetrologyAccrediationBIS;
