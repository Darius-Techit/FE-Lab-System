import axiosClient from "../axiosClient";

const ExportPDFApi = {
  exportPDFFGTTestResult: (data: Object) => {
    const url = `export-pdf/fgt-test-result`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  exportPDFCMATestResult: (data: Object) => {
    const url = `export-pdf/cma-test-result`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  exportPDFCT09TestResult: (data: Object) => {
    const url = `export-pdf/ct09-test-result`;
    return axiosClient.post(url, data, {
      responseType: "blob",
    });
  },
  confirmDownloadPDFFGT
    : (data: Object) => {
      const url = `export-pdf/confirm-fgt-test-result`;
      return axiosClient.post(url, data, {
        responseType: "blob",
      });
    },
  confirmDownloadPDFCT09
    : (data: Object) => {
      const url = `export-pdf/confirm-ct09-test-result`;
      return axiosClient.post(url, data, {
        responseType: "blob",
      });
    },
  confirmDownloadPDFCMA
    : (data: Object) => {
      const url = `export-pdf/confirm-cma-test-result`;
      return axiosClient.post(url, data, {
        responseType: "blob",
      });
    },
};

export default ExportPDFApi;
