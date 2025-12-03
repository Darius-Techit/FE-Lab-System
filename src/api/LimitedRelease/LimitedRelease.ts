import axiosClient from "../axiosClient";

const LimitedReleaseApi = {
  getOfficialLRList: (
    page: number,
    pageSize: number,
    data?: Object,
    sort?: Object
  ) => {
    const url = `limited-release/get-official-internal-lr-list?page=${page}&pageSize=${pageSize}`;
    return axiosClient.post(url, { ...data, sort });
  },
  getHistoryView: (data: Object) => {
    const url = `limited-release/get-official-internal-lr-history-view`;
    return axiosClient.post(url, { ...data });
  },
  addUploadReasonOfficialInternalLR: (data?: Object) => {
    const url = `limited-release/add-upload-reason-official-internal-lr`;
    return axiosClient.post(url, { ...data });
  },
  addUploadCommentOfficialInternalLR: (data?: Object) => {
    const url = `limited-release/add-upload-comment-official-internal-lr`;
    return axiosClient.post(url, { ...data });
  },
  addUploadRequestStatusOfficialInternalLRF: (data?: Object) => {
    const url = `limited-release/add-upload-request-status-official-internal-lr`;
    return axiosClient.post(url, { ...data });
  },
  addUploadReleaseRejectOfficialInternalLR: (data?: Object) => {
    const url = `limited-release/add-upload-release-reject-official-internal-lr`;
    return axiosClient.post(url, { ...data });
  },
  addUploadAttachmentOfficialInternalLR: (data?: Object) => {
    const url = `limited-release/add-upload-attachment-official-internal-lr`;
    return axiosClient.post(url, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  uploadAttachmentOfficialInternalLR: (file: any, data: any) => {
    const url = `limited-release/upload-attachment-official-internal-lr`;
    const formData = new FormData();
    formData.append("upload", file);
    formData.append("data", JSON.stringify(data));
    return axiosClient.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  removeAttachmentOfficialInternalLR: (
    ID: string
  ) => {
    const url = `limited-release/remove-attachment-file-official-internal-lr?ID=${ID}`;
    return axiosClient.delete(url);
  },
  addUploadTicketIDOfficialInternalLR: (data?: Object) => {
    const url = `limited-release/add-upload-ticket-id-official-internal-lr`;
    return axiosClient.post(url, { ...data });
  },
  addUploadDocumentCheckOfficialInternalLR: (data?: Object) => {
    const url = `limited-release/add-upload-document-check-official-internal-lr`;
    return axiosClient.post(url, { ...data });
  },
  addUploadLabSubConfirmOfficialInternalLR: (data?: Object) => {
    const url = `limited-release/add-upload-lab-sub-confirm-official-internal-lr`;
    return axiosClient.post(url, { ...data });
  },
  getDefectFGTOfficialInternalLR: (data?: Object) => {
    const url = `limited-release/get-defect-fgt-official-internal-lr`;
    return axiosClient.post(url, { ...data });
  },
  sendMailLimitedRelease: (data: any) => {
    const url = `limited-release/send-mail-limited-release`;
    return axiosClient.post(url, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

  },
  //Factory Disclaimer
  getFactoryDisclaimerList: (
    page: number,
    data?: Object,
    sort?: Object
  ) => {
    const url = `limited-release/get-factory-disclaimer-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  addUpdateFDNoFactoryDisclaimer: (data?: Object) => {
    const url = `limited-release/add-update-fd-no-factory-disclaimer`;
    return axiosClient.post(url, { ...data });
  },
  addUpdateApprovedDateFactoryDisclaimer: (data?: Object) => {
    const url = `limited-release/add-update-approved-date-factory-disclaimer`;
    return axiosClient.post(url, { ...data });
  },
  getAttachmentFileFactoryDisclaimer: (data: Object) => {
    const url = `limited-release/get-attachment-file-factory-disclaimer-list`;
    return axiosClient.post(url, data);
  },
  getAttachmentFileOfficicalLR: (data: Object) => {
    const url = `limited-release/get-attachment-file-offical-lr-list`;
    return axiosClient.post(url, data);
  },
  uploadAttachmentFileFactoryDisclaimer: (file: any, data: any) => {
    const url = `limited-release/upload-attachment-file-factory-disclaimer`;
    const formData = new FormData();
    formData.append("upload", file);
    formData.append("data", JSON.stringify(data));
    return axiosClient.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  removeAttachmentFileFactoryDisclaimer: (
    ID: string
  ) => {
    const url = `limited-release/remove-attachment-file-factory-disclaimer?ID=${ID}`;
    return axiosClient.delete(url);
  },
  //CMA Risky List
  getDataCMARiskyList: (
    page: number,
    data?: Object,
    sort?: Object
  ) => {
    const url = `limited-release/get-data-cma-risky-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  addUpdateReasonCMARiskyList: (data?: Object) => {
    const url = `limited-release/add-update-reason-cma-risky-list`;
    return axiosClient.post(url, { ...data });
  },
  addUpdateLinkATPCMARiskyList: (data?: Object) => {
    const url = `limited-release/add-update-link-atp-cma-risky-list`;
    return axiosClient.post(url, { ...data });
  },
  addUpdateFDMailCMARiskyList: (data?: Object) => {
    const url = `limited-release/add-update-fd-mail-cma-risky-list`;
    return axiosClient.post(url, { ...data });
  },
  addUpdateLOMailCMARiskyList: (data?: Object) => {
    const url = `limited-release/add-update-lo-mail-cma-risky-list`;
    return axiosClient.post(url, { ...data });
  },
  getAttachmentFileCMARiskyList: (data: Object) => {
    const url = `limited-release/get-attachment-file-cma-risky-list`;
    return axiosClient.post(url, data);
  },
  uploadAttachmentFileCMARiskyList: (file: any, data: any) => {
    const url = `limited-release/upload-attachment-file-cma-risky-list`;
    const formData = new FormData();
    formData.append("upload", file);
    formData.append("data", JSON.stringify(data));
    return axiosClient.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  removeAttachmentFileCMARiskyList: (
    ID: string
  ) => {
    const url = `limited-release/remove-attachment-file-cma-risky-list?ID=${ID}`;
    return axiosClient.delete(url);
  },
};

export default LimitedReleaseApi;
