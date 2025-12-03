import axiosClient from "../axiosClient";

const ExportExcelApi = {
  getRegisterTest: (data: Object) => {
    const url = `export-excel/get-register-test`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  getSampleSchedule: (data: Object) => {
    const url = `export-excel/get-sample-schedule`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  getShareSubArt: () => {
    const url = `export-excel/get-share-subArt`;
    const data = {};
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  getOnlyDestroyRegister: (data: Object) => {
    const url = `export-excel/get-only-destroy-register`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  getFinishedGoodTestAssignment: (data: Object) => {
    const url = `export-excel/get-finished-good-test-assignment`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  getRegisterBorrow: (data: Object) => {
    const url = `export-excel/get-register-borrow`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  getHistoryFGTTestResult: (data: Object) => {
    const url = `export-excel/get-history-fgt-test-result`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  getHistoryCMATestResult: (data: Object) => {
    const url = `export-excel/get-history-cma-test-result`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  getHistoryCT09TestResult: (data: Object) => {
    const url = `export-excel/get-history-ct09-test-result`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
};

export default ExportExcelApi;
