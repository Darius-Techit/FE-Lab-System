import { useEffect, useState } from "react";
import Modal from "../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import ModalFooter from "../../../../../../components/Modal/ModalFooter";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import { ILimitedReleaseCMARiskyList } from "../../../../../../interface/CMARiskyList";
import * as Yup from "yup";
import { useFormik } from "formik";
import Input from "../../../../../../components/common/Input";
import { Toast } from "../../../../../../utils/helper/Toasts";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";

type Props = {
  dataCMARiskyList: ILimitedReleaseCMARiskyList;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

const LOMail = ({ dataCMARiskyList, getNameColumn, setGetNameColumn, setRefreshKey }: Props) => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  const validationSchema = Yup.object().shape({
    LO_Mail: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      LO_Mail: ""
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response =
          await LimitedReleaseApi.addUpdateLOMailCMARiskyList({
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
    if (getNameColumn === "LO_Mail") {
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
        style={{ width: "350px" }}
      >
        <form onSubmit={formik.handleSubmit}>
          <ModalHeader setOpenModal={setOpenModal}>LO Mail</ModalHeader>
          <ModalBody>
            <Input
              label="LO Mail"
              name="LO_Mail"
              type="input"
              value={formik.values.LO_Mail}
              onChange={formik.handleChange}
              customClassNameInput={" text-[16px] "}
              helperText={
                formik.errors.LO_Mail && formik.touched.LO_Mail
                  ? formik.errors.LO_Mail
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

export default LOMail
