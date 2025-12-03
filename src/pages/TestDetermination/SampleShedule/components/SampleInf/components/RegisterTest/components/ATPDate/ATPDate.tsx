import { useEffect, useState } from "react";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import ModalFooter from "../../../../../../../../../components/Modal/ModalFooter";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import * as Yup from "yup";
import { useFormik } from "formik";
import Input from "../../../../../../../../../components/common/Input";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import { Toast } from "../../../../../../../../../utils/helper/Toasts";

type Props = {
  registerTestData: IRegisterTest;
  setRefreshKey: (item: any) => void;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
};

const ATPDate = ({
  registerTestData,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  const validationSchema = Yup.object().shape({
    ATP_Date: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      ATP_Date: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response = await RegisterTestApi.updateATPDateRegisterTest({
          ...data,
          ID_Register_Test: registerTestData.ID_Register_Test,
          Season: registerTestData.Season,
          Article: registerTestData.Article,
          Lab_No: registerTestData.Lab_No,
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
    if (getNameColumn === "ATP_Date") {
      formik.resetForm();
      setGetNameColumn("");
      setOpenModal(true);
    }
  }, [getNameColumn, registerTestData]);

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
          <ModalHeader setOpenModal={setOpenModal}>ATP Date</ModalHeader>
          <ModalBody>
            {" "}
            <Input
              label={"ATP Date"}
              type="date"
              name="ATP_Date"
              value={formik.values.ATP_Date}
              onChange={formik.handleChange}
              helperText={
                formik.errors.ATP_Date && formik.touched.ATP_Date
                  ? formik.errors.ATP_Date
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

export default ATPDate;
