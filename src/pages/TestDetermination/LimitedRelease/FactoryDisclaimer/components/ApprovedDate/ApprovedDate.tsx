import { useEffect, useState } from "react";
import Input from "../../../../../../components/common/Input";
import Modal from "../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import ModalFooter from "../../../../../../components/Modal/ModalFooter";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import * as Yup from "yup";
import { useFormik } from "formik";
import { Toast } from "../../../../../../utils/helper/Toasts";
import { ILimitedReleaseFactoryDisclaimer } from "../../../../../../interface/FactoryDisclaimer";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";

type Props = {
  dataFactoryDisclaimer: ILimitedReleaseFactoryDisclaimer;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};
const ApprovedDate = ({
  dataFactoryDisclaimer,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  const validationSchema = Yup.object().shape({
    Approved_Date: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Approved_Date: dataFactoryDisclaimer.Approved_Date
        ? dataFactoryDisclaimer.Approved_Date
        : "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response =
          await LimitedReleaseApi.addUpdateApprovedDateFactoryDisclaimer({
            ...data,
            ID_Register_Test: dataFactoryDisclaimer.ID_Register_Test,
            Season: dataFactoryDisclaimer.Season,
            Article: dataFactoryDisclaimer.Article,
            Lab_No: dataFactoryDisclaimer.Lab_No,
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
    if (getNameColumn === "Approved_Date") {
      formik.resetForm();
      setGetNameColumn("");
      setOpenModal(true);
    }
  }, [getNameColumn, dataFactoryDisclaimer]);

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
          <ModalHeader setOpenModal={setOpenModal}>Approved Date</ModalHeader>
          <ModalBody>
            <Input
              label={"Approved Date"}
              type="date"
              name="Approved_Date"
              value={formik.values.Approved_Date}
              onChange={formik.handleChange}
              helperText={
                formik.errors.Approved_Date && formik.touched.Approved_Date
                  ? formik.errors.Approved_Date
                  : null
              }
            />
          </ModalBody>
          <ModalFooter setOpenModal={setOpenModal} />
        </form>
      </Modal>
    </>
  );
};

export default ApprovedDate;
