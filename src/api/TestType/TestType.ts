import { ICMAForm } from "../../interface/CMAForm";
import { ICT09Form } from "../../interface/CT09Form";
import axiosClient from "../axiosClient";

const TestTypeApi = {
  getCategory: () => {
    const url = `test-type/get-category`;
    return axiosClient.post(url);
  },
  //FGT
  getTestTypeFGT: (page: number, pageSize: number, data?: Object) => {
    const url = `test-type/get-fgt-list?page=${page}&pageSize=${pageSize}`;
    return axiosClient.post(url, data);
  },
  getInfFGT: (idTestType: string) => {
    const url = `test-type/get-inf-fgt?idTestType=${idTestType}`;
    return axiosClient.post(url);
  },
  getMethodFGT: (idTestType: string) => {
    const url = `test-type/get-method-fgt?idTestType=${idTestType}`;
    return axiosClient.post(url);
  },
  addTestTypeFGT: (data: Object) => {
    const url = `test-type/add-fgt`;
    return axiosClient.post(url, data);
  },
  editTestTypeFGT: (data: Object) => {
    const url = `test-type/edit-fgt`;
    return axiosClient.post(url, data);
  },
  removeTestTypeFGT: (idTestType: string) => {
    const url = `test-type/remove-fgt?idTestType=${idTestType}`;
    return axiosClient.delete(url);
  },
  //CT09
  getTestTypeCT09: (page: number, pageSize: number, data?: Object) => {
    const url = `test-type/get-ct09-list?page=${page}&pageSize=${pageSize}`;
    return axiosClient.post(url, data);
  },
  getInfCT09: (idTestType: string) => {
    const url = `test-type/get-inf-ct09?idTestType=${idTestType}`;
    return axiosClient.post(url);
  },
  getMethodCT09: (idTestType: string) => {
    const url = `test-type/get-method-ct09?idTestType=${idTestType}`;
    return axiosClient.post(url);
  },
  addTestTypeCT09: (data: ICT09Form) => {
    const url = `test-type/add-ct09`;
    return axiosClient.post(url, data);
  },
  editTestTypeCT09: (data: Object) => {
    const url = `test-type/edit-ct09`;
    return axiosClient.post(url, data);
  },
  removeTestTypeCT09: (idTestType: string) => {
    const url = `test-type/remove-ct09?idTestType=${idTestType}`;
    return axiosClient.delete(url);
  },
  //CMA
  getTestTypeCMA: (page: number, pageSize: number, data?: Object) => {
    const url = `test-type/get-cma-list?page=${page}&pageSize=${pageSize}`;
    return axiosClient.post(url, data);
  },
  getInfCMA: (idTestType: string) => {
    const url = `test-type/get-inf-cma?idTestType=${idTestType}`;
    return axiosClient.post(url);
  },
  getMethodCMA: (idTestType: string) => {
    const url = `test-type/get-method-cma?idTestType=${idTestType}`;
    return axiosClient.post(url);
  },
  addTestTypeCMA: (data: ICMAForm) => {
    const url = `test-type/add-cma`;
    return axiosClient.post(url, data);
  },
  editTestTypeCMA: (data: Object) => {
    const url = `test-type/edit-cma`;
    return axiosClient.post(url, data);
  },
  removeTestTypeCMA: (idTestType: string) => {
    const url = `test-type/remove-cma?idTestType=${idTestType}`;
    return axiosClient.delete(url);
  },
};

export default TestTypeApi;
