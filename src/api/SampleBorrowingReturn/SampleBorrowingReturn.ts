import axiosClient from "../axiosClient";

const SampleBorrowingReturnApi = {
  getRegisterReturnList: (page: number, data: Object, sort?: Object) => {
    const url = `sample-borrowing-return/get-register-return-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  getRegisterReturnInfo: () => {
    const url = `sample-borrowing-return/get-register-return-info`;
    return axiosClient.get(url);
  },
  noteRemarkByLabReturnInfo: (data: Object) => {
    const url = `sample-borrowing-return/note-remark-by-lab-return-info`;
    return axiosClient.post(url, data);
  },
  addRegisterReturnInfo: (data: any) => {
    const url = `sample-borrowing-return/add-register-return-info`;
    return axiosClient.post(url, data);
  },
  confirmReturnStatusRegisterBorrow: (data: any) => {
    const url = `sample-borrowing-return/confirm-return-status-register-borrow?ID_Register_Test=${data.ID_Register_Test}&Lab_No=${data.Lab_No}`;
    return axiosClient.put(url);
  },
  getReturnLabConfirmBellList: (page: number, data: Object, sort?: Object) => {
    const url = `sample-borrowing-return/get-return-lab-confirm-bell-list?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  confirmReturnLabConfirmBell: (data: Object) => {
    const url = `sample-borrowing-return/confirm-return-lab-confirm-bell`;
    return axiosClient.post(url, data);
  },
};

export default SampleBorrowingReturnApi;
