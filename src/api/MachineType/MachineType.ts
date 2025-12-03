import axiosClient from "../axiosClient";

const MachineTypeApi = {
  getTester: (itemSearch: string) => {
    const url = `test-assignment/get-tester`;
    return axiosClient.post(url, { User: itemSearch });
  },
  getMachineType: (page: number, data?: Object, sort?: Object) => {
    const url = `test-assignment/get-machine-type?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  updateMachineTypeByTester: (data?: Object) => {
    const url = `test-assignment/update-machine-type-by-tester`;
    return axiosClient.post(url, { ...data });
  },
  getMachineCapacity: (page: number, data?: Object, sort?: Object) => {
    const url = `test-assignment/get-machine-capacity?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  updateMachineCapacityMachinePer: (data?: Object) => {
    const url = `test-assignment/update-machine-capacity-machine-per`;
    return axiosClient.post(url, { ...data });
  },
  updateMachineCapacityCircleTime: (data?: Object) => {
    const url = `test-assignment/update-machine-capacity-circle-time`;
    return axiosClient.post(url, { ...data });
  },
};

export default MachineTypeApi;
