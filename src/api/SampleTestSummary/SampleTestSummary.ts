import axiosClient from "../axiosClient";

const SampleTestSummaryApi = {
    getSampleTestSummary: (page: number,
        data?: Object,
        sort?: Object) => {
        const url = `sample-test-summary/get-sample-test-summary?page=${page}`;
        return axiosClient.post(url, { ...data, sort });
    },
    getPending: (formType: string, article: string) => {
        let data = {};
        const url = `sample-test-summary/get-sample-test-summary-pending?formType=${formType}&article=${article}`;
        return axiosClient.post(url, { ...data });
    },
    getUnderTesting: (formType: string, article: string) => {
        let data = {};
        const url = `sample-test-summary/get-sample-test-summary-under-testing?formType=${formType}&article=${article}`;
        return axiosClient.post(url, { ...data });
    },
    getFailLR: (formType: string, article: string) => {
        let data = {};
        const url = `sample-test-summary/get-sample-test-summary-fail-lr?formType=${formType}&article=${article}`;
        return axiosClient.post(url, { ...data });
    },
};

export default SampleTestSummaryApi;
