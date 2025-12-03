import { IRegisterForm } from "../../utils/interface/SampleBorrowing";
import axiosClient from "../axiosClient";

const SampleBorrowingApi = {
  getRegisterList: (page: number, data: Object, sort?: Object) => {
    const url = `sample-borrowing/get-register-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  updateRegister: (
    idRegisterTest: string,
    labNo: string,
    data: IRegisterForm
  ) => {
    const url = `sample-borrowing/update-register?ID_Register_Test=${idRegisterTest}&Lab_No=${labNo}`;
    return axiosClient.put(url, data);
  },
  getRegisterLabConfirmBellList: (
    page: number,
    data: Object,
    sort?: Object
  ) => {
    const url = `sample-borrowing/get-register-lab-confirm-bell-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  confirmRegisterLabConfirmBell: (data: Object) => {
    const url = `sample-borrowing/confirm-register-lab-confirm-bell`;
    return axiosClient.post(url, data);
  },
  getRegisterBorrowList: (page: number, data: Object, sort?: Object) => {
    const url = `sample-borrowing/get-register-borrow-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  getRegisterBorrowInfo: (
    idRegisterTest: string,
    labNo: string,
    formType: string
  ) => {
    const url = `sample-borrowing/get-register-borrow-info?ID_Register_Test=${idRegisterTest}&Lab_No=${labNo}&Form_Type=${formType}`;
    return axiosClient.get(url);
  },
  addRegisterBorrow: (data: Object) => {
    const url = `sample-borrowing/add-register-borrow`;
    return axiosClient.post(url, data);
  },
  editRegisterBorrow: (id: string, data: Object) => {
    const url = `sample-borrowing/edit-register-borrow?ID=${id}`;
    return axiosClient.put(url, data);
  },
  removeRegisterBorrow: (id: string, idRegisterTest: string, labNo: string) => {
    const url = `sample-borrowing/remove-register-borrow?ID=${id}&ID_Register_Test=${idRegisterTest}&Lab_No=${labNo}`;
    return axiosClient.delete(url);
  },
  confirmBorrowStatusRegisterBorrow: (
    id: string,
    idRegisterTest: string,
    labNo: string
  ) => {
    const url = `sample-borrowing/confirm-borrow-status-register-borrow?ID=${id}&ID_Register_Test=${idRegisterTest}&Lab_No=${labNo}`;
    return axiosClient.put(url);
  },
  confirmReturnStatusRegisterBorrow: (
    id: string,
    idRegisterTest: string,
    labNo: string
  ) => {
    const url = `sample-borrowing/confirm-return-status-register-borrow?ID=${id}&ID_Register_Test=${idRegisterTest}&Lab_No=${labNo}`;
    return axiosClient.put(url);
  },
  getRegisterLabConfirmDestroyList: (
    page: number,
    data: Object,
    sort?: Object
  ) => {
    const url = `sample-borrowing/get-register-lab-confirm-destroy-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  destroyAllRegisterLabConfirmDestroy: () => {
    const url = `sample-borrowing/destroy-all-register-lab-confirm-destroy`;
    return axiosClient.post(url);
  },
};

export default SampleBorrowingApi;
