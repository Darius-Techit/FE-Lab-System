import axiosClient from "../axiosClient";

const RegisterTestApi = {
  getTestType: (data: Object) => {
    const url = `register-test/get-test-type`;
    return axiosClient.post(url, data);
  },
  getRegisterTest: (page: number, data: Object) => {
    const url = `register-test/get-register-test?page=${page}`;
    return axiosClient.post(url, data);
  },
  getAllRegisterTestGetDate: (data: Object) => {
    const url = `register-test/get-all-register-test-get-date`;
    return axiosClient.post(url, data);
  },
  getRegisterTestTestMethod: (data: Object) => {
    const url = `register-test/get-register-test-test-type`;
    return axiosClient.post(url, data);
  },
  getRegiterTestTestTypeMethodForFGT: (data: Object) => {
    const url = `register-test/get-register-test-test-method-for-fgt`;
    return axiosClient.post(url, data);
  },
  getRegisterTestArticleList: (page: number, sort?: Object) => {
    let data = {};
    const url = `register-test/get-register-test-article-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  getHistoryTestResult: (page: number, data: Object) => {
    const url = `register-test/get-history-test-result?page=${page}`;
    return axiosClient.post(url, data);
  },
  getRegisterTestCountShareSubArt: () => {
    const url = `register-test/get-register-test-count-share-subart`;
    let data = {};
    return axiosClient.post(url, data);
  },
  getRegisterTestShareSubArtList: (page: number, data?: Object) => {
    const url = `register-test/get-register-test-share-subart-list?page=${page}`;
    return axiosClient.post(url, data);
  },
  getRegisterTestHistoryComment: (page: number, data: Object) => {
    const url = `register-test/get-register-test-history-comment-list?page=${page}`;
    return axiosClient.post(url, data);
  },
  checkFailItem: (data: Object) => {
    const url = `register-test/check-fail-item`;
    return axiosClient.post(url, data);
  },
  addRegisterTest: (data: Object) => {
    const url = `register-test/add-register-test`;
    return axiosClient.post(url, data);
  },
  editRegisterTest: (data: Object) => {
    const url = `register-test/edit-register-test`;
    return axiosClient.post(url, data);
  },
  removeRegisterTest: (
    ID_Register_Test: string,
    Season: string,
    Article: string,
    Lab_No: string
  ) => {
    const url = `register-test/remove-register-test?idRegisterTest=${ID_Register_Test}&season=${Season}&article=${Article}&labNo=${Lab_No}`;
    return axiosClient.delete(url);
  },
  hideRegisterTest: (
    ID_Register_Test: string,
    Season: string,
    Article: string,
    Lab_No: string
  ) => {
    const url = `register-test/hide-register-test?idRegisterTest=${ID_Register_Test}&season=${Season}&article=${Article}&labNo=${Lab_No}`;
    return axiosClient.delete(url);
  },
  confirmShareSubArt: (data?: Object) => {
    const url = `register-test/confirm-share-subart`;
    return axiosClient.post(url, { ...data });
  },
  labReBookingRegisterTest: (
    ID_Register_Test: string,
    Season: string,
    Article: string,
    Lab_No: string
  ) => {
    const url = `register-test/lab-re-booking-register-test?idRegisterTest=${ID_Register_Test}&season=${Season}&article=${Article}&labNo=${Lab_No}`;
    return axiosClient.delete(url);
  },
  fdReBookingRegisterTest: (data?: Object) => {
    const url = `register-test/fd-re-booking-register-test`;
    return axiosClient.post(url, data);
  },
  updateATPDateRegisterTest: (data?: Object) => {
    const url = `register-test/update-atp-date-register-test`;
    return axiosClient.post(url, { ...data });
  },
  updateFastTrackRegisterTest: (data?: Object) => {
    const url = `register-test/update-fast-track-register-test`;
    return axiosClient.post(url, { ...data });
  },
  confirmLabRegisterTest: (data: Object) => {
    const url = `register-test/confirm-lab-register-test`;
    return axiosClient.post(url, data);
  },
  unconfirmLabRegisterTest: (data: Object) => {
    const url = `register-test/unconfirm-lab-register-test`;
    return axiosClient.post(url, data);
  },
  checkConfirmLabReceiveDate: (data: Object) => {
    const url = `register-test/check-confirm-lab-receive-date`;
    return axiosClient.post(url, data);
  },
  confirmFDSendRequestToCancel: (data: Object) => {
    const url = `register-test/confirm-fd-send-request-to-cancel`;
    return axiosClient.post(url, data);
  },
  confirmCaseStatusByLab: (data: Object) => {
    const url = `register-test/confirm-case-status-by-lab`;
    return axiosClient.post(url, data);
  },
  checkBlockLabConfirm: (data: Object) => {
    const url = `register-test/check-block-lab-confirm`;
    return axiosClient.post(url, data);
  },
  //FGT Confirm Lab
  getInfoFGT: (data: Object) => {
    const url = `register-test/get-info-fgt`;
    return axiosClient.post(url, data);
  },
  getInfoFGTMethod: (data: Object) => {
    const url = `register-test/get-info-fgt-method`;
    return axiosClient.post(url, data);
  },
  confirmFGTMethod: (data: any) => {
    const url = `register-test/confirm-fgt-method`;
    return axiosClient.post(url, data);
  },
  //CT09 Confirm Lab
  getInfoCT09: (data: any) => {
    const url = `register-test/get-info-ct09`;
    return axiosClient.post(url, data);
  },
  getInfoCT09Method: (data: Object) => {
    const url = `register-test/get-info-ct09-method`;
    return axiosClient.post(url, data);
  },
  confirmCT09Method: (data: any) => {
    const url = `register-test/confirm-ct09-method`;
    return axiosClient.post(url, data);
  },
  //CMA Confirm Lab
  getInfoCMA: (data: any) => {
    const url = `register-test/get-info-cma`;
    return axiosClient.post(url, data);
  },
  getInfoCMAMethod: (data: Object) => {
    const url = `register-test/get-info-cma-method`;
    return axiosClient.post(url, data);
  },
  confirmCMA: (data: any) => {
    const url = `register-test/confirm-cma-method`;
    return axiosClient.post(url, data);
  },
  updateQuantityCMA: (data: any) => {
    const url = `register-test/update-quantity-cma`;
    return axiosClient.post(url, data);
  },
  //Test Result FGT
  getTestResultFGT: (data: any) => {
    const url = `register-test/get-test-result-fgt`;
    return axiosClient.post(url, data);
  },
  getTestResultTestingFGT: (data: any) => {
    const url = `register-test/get-test-result-testing-fgt`;
    return axiosClient.post(url, data);
  },
  getTestResultTestingRequirementFGT: (data: any) => {
    const url = `register-test/get-test-result-testing-requirement-fgt`;
    return axiosClient.post(url, data);
  },
  addTestResultFGT: (data: any) => {
    const url = `register-test/add-test-result-fgt`;
    return axiosClient.post(url, data);
  },
  confirmTestResultFGT: (data: any) => {
    const url = `register-test/confirm-test-result-fgt`;
    return axiosClient.post(url, data);
  },
  unConfirmTestResultFGT: (data: any) => {
    const url = `register-test/unconfirm-test-result-fgt`;
    return axiosClient.post(url, data);
  },
  getAttachmentFileFGT: (data: any) => {
    const url = `register-test/get-attachment-file-fgt`;
    return axiosClient.post(url, data);
  },
  checkConfirmFGT: (ID_Register_Test: string, Lab_No: string) => {
    const url = `register-test/check-confirm-fgt?idRegisterTest=${ID_Register_Test}&labNo=${Lab_No}`;
    return axiosClient.get(url);
  },
  uploadAttachmentFileFGT: (file: any, data: any) => {
    const url = `register-test/upload-attachment-file-fgt`;
    const formData = new FormData();
    formData.append("upload", file);
    formData.append("data", JSON.stringify(data));
    return axiosClient.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  webcamFGT: (file: any, data: any) => {
    const url = `register-test/webcam-fgt`;
    const formData = new FormData();
    formData.append("webcam", file);
    formData.append("data", JSON.stringify(data));
    return axiosClient.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  removeAttachmentFileFGT: (data: any) => {
    const url = `register-test/remove-attachment-file-fgt?ID_File=${data.ID_File}&File=${data.File}`;
    return axiosClient.delete(url);
  },
  checkHighLightFGTRetest: (data: any) => {
    const url = `register-test/check-highlight-fgt-retest`;
    return axiosClient.post(url, data);
  },
  //Test Result CMA
  getTestResultCMA: (data: any) => {
    const url = `register-test/get-test-result-cma`;
    return axiosClient.post(url, data);
  },
  addTestResultCMA: (data: any) => {
    const url = `register-test/add-test-result-cma`;
    return axiosClient.post(url, data);
  },
  confirmTestResultCMA: (data: any) => {
    const url = `register-test/confirm-test-result-cma`;
    return axiosClient.post(url, data);
  },
  unConfirmTestResultCMA: (data: any) => {
    const url = `register-test/unconfirm-test-result-cma`;
    return axiosClient.post(url, data);
  },
  getAttachmentFileCMA: (data: any) => {
    const url = `register-test/get-attachment-file-cma`;
    return axiosClient.post(url, data);
  },
  checkConfirmCMA: (ID_Register_Test: string, Lab_No: string) => {
    const url = `register-test/check-confirm-cma?idRegisterTest=${ID_Register_Test}&labNo=${Lab_No}`;
    return axiosClient.get(url);
  },
  uploadAttachmentFileCMA: (file: any, data: any) => {
    const url = `register-test/upload-attachment-file-cma`;
    const formData = new FormData();
    formData.append("upload", file);
    formData.append("data", JSON.stringify(data));
    return axiosClient.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  webcamCMA: (file: any, data: any) => {
    const url = `register-test/webcam-cma`;
    const formData = new FormData();
    formData.append("webcam", file);
    formData.append("data", JSON.stringify(data));
    return axiosClient.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  removeAttachmentFileCMA: (data: any) => {
    const url = `register-test/remove-attachment-file-cma?ID_File=${data.ID_File}&File=${data.File}`;
    return axiosClient.delete(url);
  },
  checkHighLightCMARetest: (data: any) => {
    const url = `register-test/check-highlight-cma-retest`;
    return axiosClient.post(url, data);
  },
  //Test Result CT09
  getTestResultCT09: (data: any) => {
    const url = `register-test/get-test-result-ct09`;
    return axiosClient.post(url, data);
  },
  addTestResultCT09: (data: any) => {
    const url = `register-test/add-test-result-ct09`;
    return axiosClient.post(url, data);
  },
  confirmTestResultCT09: (data: any) => {
    const url = `register-test/confirm-test-result-ct09`;
    return axiosClient.post(url, data);
  },
  unConfirmTestResultCT09: (data: any) => {
    const url = `register-test/unconfirm-test-result-ct09`;
    return axiosClient.post(url, data);
  },
  checkHighLightCT09Retest: (data: any) => {
    const url = `register-test/check-highlight-ct09-retest`;
    return axiosClient.post(url, data);
  },
  //FD Decision
  checkFDDecision: (data: any) => {
    const url = `register-test/check-fd-decision`;
    return axiosClient.post(url, data);
  },
  addFDDecisionFGT: (file: any, data: any) => {
    const url = `register-test/add-fd-decision-fgt`;
    const formData = new FormData();
    formData.append("attachments", file);
    formData.append("data", JSON.stringify(data));
    return axiosClient.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  addFDDecisionCT09: (file: any, data: any) => {
    const url = `register-test/add-fd-decision-ct09`;
    const formData = new FormData();
    formData.append("attachments", file);
    formData.append("data", JSON.stringify(data));
    return axiosClient.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  addFDDecisionCMA: (file: any, data: any) => {
    const url = `register-test/add-fd-decision-cma`;
    const formData = new FormData();
    formData.append("attachments", file);
    formData.append("data", JSON.stringify(data));
    return axiosClient.post(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  RemarkTestingByLab: (data: Object) => {
    const url = `register-test/remark-testing-by-lab`;
    return axiosClient.post(url, data);
  },
};

export default RegisterTestApi;
