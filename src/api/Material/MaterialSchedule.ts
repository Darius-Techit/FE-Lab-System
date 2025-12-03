import axiosClient from "../axiosClient";

const MaterialScheduleApi = {
    getInfMaterialID: (materialID: string) => {
        const url = `material/get-inf-material-id?materialID=${materialID}`;
        return axiosClient.post(url);
    },
    getMaterialScheduleInf: (
        page: number,
        pageSize: number,
        data?: Object,
        sort?: Object
    ) => {
        const url = `material-schedule/get-material-inf?page=${page}&pageSize=${pageSize}`;
        return axiosClient.post(url, { ...data, sort });
    },
};

export default MaterialScheduleApi;
