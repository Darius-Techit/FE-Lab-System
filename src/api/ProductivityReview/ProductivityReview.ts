import axiosClient from "../axiosClient";

const ProductivityReviewApi = {
    getFinishedGoodSampleDeliveryList: (
        page: number,
        pageSize: number,
        data?: Object,
        sort?: Object
    ) => {
        const url = `productivity-review/get-finished-good-sample-delivery-list?page=${page}&pageSize=${pageSize}`;
        return axiosClient.post(url, { ...data, sort });
    },
    getFinishedGoodSampleDeliveryInfo: (
        page: number,
        pageSize: number,
        data?: Object,
        sort?: Object
    ) => {
        const url = `productivity-review/get-finished-good-sample-delivery-info?page=${page}&pageSize=${pageSize}`;
        return axiosClient.post(url, { ...data, sort });
    },
    getFinishedGoodSpecimenQuantityList: (
        page: number,
        pageSize: number,
        data?: Object,
        sort?: Object
    ) => {
        const url = `productivity-review/get-finished-good-sample-specimen-quantity-list?page=${page}&pageSize=${pageSize}`;
        return axiosClient.post(url, { ...data, sort });
    },
    getFinishedGoodSpecimenQuantityInfo: (
        page: number,
        pageSize: number,
        data?: Object,
        sort?: Object
    ) => {
        const url = `productivity-review/get-finished-good-sample-specimen-quantity-info?page=${page}&pageSize=${pageSize}`;
        return axiosClient.post(url, { ...data, sort });
    },
    getFinishedGoodSampleReceiptStatus: (
        page: number,
        data?: Object,
    ) => {
        const url = `productivity-review/get-finished-good-sample-receipt-status-list?page=${page}`;
        return axiosClient.post(url, data);
    },
    getFinishedGoodByCategoryNotYetBooked: (page: number, data: Object) => {
        const url = `productivity-review/get-finished-good-sample-receipt-status-by-category-not-yet-booked?page=${page}`;
        return axiosClient.post(url, data);
    },
    getFinishedGoodByCategoryNotYetReceived: (page: number, data: Object) => {
        const url = `productivity-review/get-finished-good-sample-receipt-status-by-category-not-yet-received?page=${page}`;
        return axiosClient.post(url, data);
    },
    getFinishedGoodByCategoryReceived: (page: number, data: Object) => {
        const url = `productivity-review/get-finished-good-sample-receipt-status-by-category-received?page=${page}`;
        return axiosClient.post(url, data);
    },
    getFinishedGoodTestOverView: (
        page: number,
        data?: Object,
    ) => {
        const url = `productivity-review/get-finished-good-test-overview-list?page=${page}`;
        return axiosClient.post(url, data);
    },
    getFinishedGoodByCategoryTestingWaiting: (page: number, data: Object) => {
        const url = `productivity-review/get-finished-good-sample-receipt-status-by-category-testing-waiting?page=${page}`;
        return axiosClient.post(url, data);
    },
};

export default ProductivityReviewApi;
