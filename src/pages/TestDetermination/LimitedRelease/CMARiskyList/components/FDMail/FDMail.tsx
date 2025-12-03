import { useEffect, useState } from "react";
import Modal from "../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import ModalFooter from "../../../../../../components/Modal/ModalFooter";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import { ILimitedReleaseCMARiskyList } from "../../../../../../interface/CMARiskyList";
import * as Yup from "yup";
import { useFormik } from "formik";
import Input from "../../../../../../components/common/Input";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
import { Toast } from "../../../../../../utils/helper/Toasts";

type Props = {
    dataCMARiskyList: ILimitedReleaseCMARiskyList;
    getNameColumn: string;
    setGetNameColumn: (column: string) => void;
    setRefreshKey: (item: any) => void;
};

const FDMail = ({ dataCMARiskyList, getNameColumn, setGetNameColumn, setRefreshKey }: Props) => {
    const [openModal, setOpenModal] = useState<boolean>(false);

    const validationSchema = Yup.object().shape({
        FD_Mail: Yup.string().required("Please do not leave it blank!"),
    });

    const formik = useFormik({
        initialValues: {
            FD_Mail: ""
        },
        validationSchema,
        onSubmit: async (data) => {
            try {
                const response =
                    await LimitedReleaseApi.addUpdateFDMailCMARiskyList({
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
        if (getNameColumn === "FD_Mail") {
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
                style={{ width: "300px" }}
            >
                <form onSubmit={formik.handleSubmit}>
                    <ModalHeader setOpenModal={setOpenModal}>FD Mail</ModalHeader>
                    <ModalBody>
                        <Input
                            label="FD Mail"
                            name="FD_Mail"
                            type="input"
                            customClassNameInput={" text-[16px] "}
                            value={formik.values.FD_Mail}
                            onChange={formik.handleChange}
                            helperText={
                                formik.errors.FD_Mail && formik.touched.FD_Mail
                                    ? formik.errors.FD_Mail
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

export default FDMail
