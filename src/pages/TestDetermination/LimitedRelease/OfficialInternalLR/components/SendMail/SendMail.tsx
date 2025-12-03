import { ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import Button from "../../../../../../components/common/Button";
import Input from "../../../../../../components/common/Input";
import TextArea from "../../../../../../components/common/TextArea";
import { Toast } from "../../../../../../utils/helper/Toasts";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";

type Props = {
    dataOfficicalLR: ILimitedReleaseOfficialLR;
    getNameColumn: string;
    setGetNameColumn: (column: string) => void;
    setRefreshKey: (item: any) => void;
    tabName: string;
};
const SendMail = ({
    dataOfficicalLR,
    getNameColumn,
    setGetNameColumn,
    setRefreshKey,
    tabName
}: Props) => {
    const [openModalSendMail, setOpenModalSendMail] = useState<boolean>(false);

    const validationSchema = Yup.object().shape({
        Mail_To: Yup.string()
            .email("Invalid Email")
            .matches(/^[A-Za-z0-9._%+-]+@lacty\.com\.vn$/, "Email must end with @lacty.com.vn")
            .required("Please do not leave it blank!"),
        Subject_Mail: Yup.string()
            .required("Please do not leave it blank!"),
        Message: Yup.string()
            .required("Please do not leave it blank!"),
    })

    const formik = useFormik({
        initialValues: {
            Mail_To: "",
            Subject_Mail: "",
            Message: ""
        },
        validationSchema,
        onSubmit: async (data) => {
            try {
                const response = await LimitedReleaseApi.sendMailLimitedRelease({
                    ...data,
                    ...dataOfficicalLR,
                });
                
                if (response.status === 201) {
                    Toast.fire({
                        icon: "success",
                        title: response.data.message,
                    });
                    // setModal(!modal);
                }
            } catch (error: any) {
                console.log(error);
            }
        },
    });

    useEffect(() => {
        if (getNameColumn === "Send_Mail") {
            formik.resetForm();

            setOpenModalSendMail(!openModalSendMail);

        }
    }, [getNameColumn, dataOfficicalLR]);

    useEffect(() => {
        if (!openModalSendMail) {
            setGetNameColumn("");
        }
    }, [openModalSendMail]);
    return (
        <>
            <Modal
                alignModel="center"
                openModal={openModalSendMail}
                setOpenModal={setOpenModalSendMail}
                style={{ width: "600px" }}
            >
                <ModalHeader setOpenModal={setOpenModalSendMail}>Send Update Request</ModalHeader>
                <form onSubmit={formik.handleSubmit}>
                    <ModalBody>
                        <div className="flex items-center gap-2">
                            <div className="w-[75px] bg-[#ececec] py-2 px-8 text-center tracking-wider font-semibold">
                                TO
                            </div>
                            <div className="w-[600px]">
                                <Input
                                    name="Mail_To"
                                    type="input"
                                    value={formik.values.Mail_To}
                                    onChange={formik.handleChange}
                                    helperText={
                                        formik.errors.Mail_To && formik.touched.Mail_To
                                            ? formik.errors.Mail_To
                                            : null
                                    }
                                    customClassNameInput="!text-[14px]"
                                />
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-[75px] bg-[#ececec] py-2 px-2 text-center tracking-wider font-semibold">
                                SUBJECT
                            </div>
                            <div className="w-[600px]">
                                <Input
                                    name="Subject_Mail"
                                    type="input"
                                    value={formik.values.Subject_Mail}
                                    onChange={formik.handleChange}
                                    helperText={
                                        formik.errors.Subject_Mail && formik.touched.Subject_Mail
                                            ? formik.errors.Subject_Mail
                                            : null
                                    }
                                    customClassNameInput="!text-[14px]"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="w-[150px] bg-[#ececec] py-2 text-center tracking-wider font-semibold">
                                Message
                            </div>
                            <div>
                                <TextArea
                                    name="Message"
                                    rows={3}
                                    value={formik.values.Message}
                                    onChange={formik.handleChange}
                                    helperText={
                                        formik.errors.Message && formik.touched.Message
                                            ? formik.errors.Message
                                            : null
                                    }
                                    classNameLabel="text-black font-black !text-[14px]"
                                    customClassNameTextArea=" !mt-2 !text-[14px]"
                                />
                            </div>
                        </div>
                    </ModalBody>
                    <div className="flex gap-2 justify-end items-center px-4 pt-4 pb-2 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
                        <Button
                            label={"Send"}
                            type="submit"
                            className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
                        />
                        <Button
                            label={"Close"}
                            type="button"
                            className="text-white bg-gradient-to-r from-[#ff0000] via-[#ff0000] to-[#ff0000] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
                            onClick={() => setOpenModalSendMail(!openModalSendMail)}
                        />
                    </div>
                </form>
            </Modal>
        </>
    )
}

export default SendMail
