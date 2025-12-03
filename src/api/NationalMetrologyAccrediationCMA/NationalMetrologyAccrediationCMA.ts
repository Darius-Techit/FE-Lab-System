import axiosClient from "../axiosClient";

const NationalMetrologyAccrediationCMAApi = {
  getCMAList: (page: number, data: Object, sort?: Object) => {
    const url = `national-metrology-accrediation-cma/get-cma-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  addCMA: (data: Object) => {
    const url = `national-metrology-accrediation-cma/add-cma`;
    return axiosClient.post(url, data);
  },
  updateCMA: (data: Object) => {
    const url = `national-metrology-accrediation-cma/update-cma`;
    return axiosClient.post(url, data);
  },
  removeCMA: (id: string) => {
    const url = `national-metrology-accrediation-cma/remove-cma?ID=${id}`;
    return axiosClient.put(url);
  },
  getAttachmentFileCMAList: (data: Object) => {
    const url = `national-metrology-accrediation-cma/get-attachment-file-cma-list`;
    return axiosClient.post(url, data);
  },
  uploadFileCMA: (data: Object) => {
    const url = `national-metrology-accrediation-cma/upload-file-cma`;
    return axiosClient.post(url, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  moveOnAttachmentFileCMA: (data: Object) => {
    const url = `national-metrology-accrediation-cma/move-on-attachment-file-cma`;
    return axiosClient.post(url, data);
  },
  removeAttachmentFileCMA: (
    id: string,
    idNationalMetrologyAccrediationCMA: string
  ) => {
    const url = `national-metrology-accrediation-cma/remove-attachment-file-cma?ID=${id}&ID_National_Metrology_Accrediation_CMA=${idNationalMetrologyAccrediationCMA}`;
    return axiosClient.put(url);
  },
  sendMailCMA: (data: any) => {
    const url = `national-metrology-accrediation-bis/send-mail-cma`;
    return axiosClient.post(url, data);
  },
};

export default NationalMetrologyAccrediationCMAApi;
