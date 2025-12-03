import { useEffect, useState } from "react";
import Modal from "../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import ModalFooter from "../../../../../../components/Modal/ModalFooter";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import { ILimitedReleaseCMARiskyList } from "../../../../../../interface/CMARiskyList";
import * as Yup from "yup";
import { useFormik } from "formik";
import TextArea from "../../../../../../components/common/TextArea";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
import { Toast } from "../../../../../../utils/helper/Toasts";

type Props = {
    dataCMARiskyList: ILimitedReleaseCMARiskyList;
    getNameColumn: string;
    setGetNameColumn: (column: string) => void;
    setRefreshKey: (item: any) => void;
};
const Reason = ({ dataCMARiskyList, getNameColumn, setGetNameColumn, setRefreshKey }: Props) => {
    const [openModal, setOpenModal] = useState<boolean>(false);

    const validationSchema = Yup.object().shape({
        Reason: Yup.string().required("Please do not leave it blank!"),
    });

    const formik = useFormik({
        initialValues: {
            Reason: ""
        },
        validationSchema,
        onSubmit: async (data) => {
            try {
                const response =
                    await LimitedReleaseApi.addUpdateReasonCMARiskyList({
                        ...data,
                        ID_Register_Test: dataCMARiskyList.ID_Register_Test,
                        Season: dataCMARiskyList.Season,
                        Article: dataCMARiskyList.Article,
                        Lab_No: dataCMARiskyList.Lab_No,
                    });

                if (response.data.status === 200) {
                    setRefreshKey((oldKey: any) => oldKey + 1);
                    setOpenModal(false);
                    Toast.fire({
                        icon: "success",
                        title: response.data.message,
                    });
                } else {
                    Toast.fire({
                        icon: "error",
                        title: response.data.message,
                    });
                }
            } catch (error: any) {
                console.log(error);
            }
        },
    });

    useEffect(() => {
        if (getNameColumn === "Reason") {
            formik.resetForm();
            setGetNameColumn("");
            setOpenModal(true);
        }
    }, [getNameColumn, dataCMARiskyList]);

    useEffect(() => {
        if (!openModal) {
            setGetNameColumn("");
        }
    }, [openModal]);

    return (
        <>
            <Modal
                alignModel="center"
                openModal={openModal}
                setOpenModal={setOpenModal}
                style={{ width: "500px" }}
            >
                <form onSubmit={formik.handleSubmit}>
                    <ModalHeader setOpenModal={setOpenModal}>Detailed Reason For Failure</ModalHeader>
                    <ModalBody>
                        <TextArea
                            label="Reason"
                            name="Reason"
                            classNameLabel={"mb-2 tracking-wide"}
                            rows={4}
                            value={formik.values.Reason}
                            onChange={formik.handleChange}
                            helperText={
                                formik.errors.Reason && formik.touched.Reason
                                    ? formik.errors.Reason
                                    : null
                            }
                        />
                    </ModalBody>
                    <ModalFooter setOpenModal={setOpenModal} />
                </form>
            </Modal>
        </>
    )
}

export default Reason
