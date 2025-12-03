import axiosClient from "../axiosClient";

const SampleSheduleApi = {
  getSampleInf: (
    page: number,
    data?: Object,
    sort?: Object
  ) => {
    const url = `sample-schedule/get-sample-inf?page=${page}`;
    return axiosClient.post(url, { ...data, sort });
  },
  getModel: (
    page: number,
    article: string = "",
    sort?: Object
  ) => {
    let data = {};
    const url = `sample-schedule/get-model?page=${page}&article=${article}`;
    return axiosClient.post(url, { ...data, sort });
  },
};

export default SampleSheduleApi;
