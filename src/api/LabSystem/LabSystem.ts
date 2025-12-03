import axiosClient from "../axiosClient";

const LabSystemApi = {
    autoCreateTestConditionTester: (
        data?: Object
    ) => {
        const url = `lab-system/auto-create-test-condition-tester`;
        return axiosClient.post(url, { ...data });
    },
    getCategoryInfo: () => {
        const url = `lab-system/get-category-info`;
        return axiosClient.get(url)
    },
};

export default LabSystemApi;
