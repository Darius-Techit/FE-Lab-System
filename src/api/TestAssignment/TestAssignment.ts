import axiosClient from "../axiosClient";

const TestAssignmentApi = {
  getFinishedGoodMachineName: () => {
    const url = `test-assignment/get-finished-good-machine-name`;
    return axiosClient.get(url);
  },

  getFinishedGoodMachineCapacity: () => {
    const url = `test-assignment/get-finished-good-machine-capacity`;
    return axiosClient.get(url);
  },


  getFinishedGoodMachineTypeName: (machineName: string) => {
    const url = `test-assignment/get-finished-good-machine-type-name?machineName=${machineName}`;
    return axiosClient.post(url);
  },

  getFinishedGoodStatus: () => {
    const url = `test-assignment/get-finished-good-status`;
    return axiosClient.get(url)
  },

  getFinishedGoodTestAssignmentList: (
    page: number,
    pageSize: number,
    data?: Object,
    sort?: Object
  ) => {
    const url = `test-assignment/get-finished-good-test-assignment-list?page=${page}&pageSize=${pageSize}`;
    return axiosClient.post(url, { ...data, sort });
  },

  addUpdateFinishedGoodMachineNo: (
    data?: Object
  ) => {
    const url = `test-assignment/add-update-finished-good-machine-no`;
    return axiosClient.post(url, { ...data });
  },

  addUpdateFinishedGoodTestDate: (data?: Object) => {
    const url = `test-assignment/add-update-finished-good-test-date`;
    return axiosClient.post(url, { ...data });
  },

  addUpdateFinishedGoodAllTestDate: (data?: object[]) => {
    const url = `test-assignment/add-update-finished-good-all-test-date`;
    return axiosClient.post(url, data);
  },

  addUpdateFinishedGoodETC: (data?: Object) => {
    const url = `test-assignment/add-update-finished-good-etc`;
    return axiosClient.post(url, { ...data });
  },

  addUpdateFinishedGoodPriority: (data?: Object) => {
    const url = `test-assignment/add-update-finished-good-priority`;
    return axiosClient.post(url, { ...data });
  },

  addUpdateFinishedGoodAllPriority: (data?: object[]) => {
    const url = `test-assignment/add-update-finished-good-all-priority`;
    return axiosClient.post(url, data);
  },

  addUpdateFinishedGoodConfirmTester: (data?: Object) => {
    const url = `test-assignment/add-update-finished-good-confirm-tester`;
    return axiosClient.post(url, { ...data });
  },

  addUpdateFinishedGoodAllConfirmTester: (data?: object[]) => {
    const url = `test-assignment/add-update-finished-good-all-confirm-tester`;
    return axiosClient.post(url, data);
  },

  updateFinishedGoodMachineStatus: (data?: Object) => {
    const url = `test-assignment/update-finished-good-machine-status`;
    return axiosClient.post(url, { ...data });
  }
};

export default TestAssignmentApi;
