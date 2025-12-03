import * as Yup from "yup";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import { Toast } from "../../../../../../../../../utils/helper/Toasts";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import ModalFooter from "../../../../../../../../../components/Modal/ModalFooter";
import TextArea from "../../../../../../../../../components/common/TextArea";

type Props = {
  registerTestData: IRegisterTest;
  setRefreshKey: (item: any) => void;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
};

const ConfirmFD = ({
  registerTestData,
  setRefreshKey,
  getNameColumn,
  setGetNameColumn,
}: Props) => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  const onSendRequestToCancel = () => {
    if (Object.entries(registerTestData).length !== 0) {
      formik.resetForm();
      if (!["Booking", "Return"].includes(registerTestData.Delivery_Status)) {
        setGetNameColumn("");
        return Toast.fire({
          icon: "error",
          title: "Can't request to cancel!",
        });
      }

      if (
        registerTestData.Case_Status !== "" &&
        registerTestData.Case_Status !== null
      ) {
        setGetNameColumn("");
        return Toast.fire({
          icon: "error",
          title: "Data is solved or data is requesting to cancel",
        });
      }

      setOpenModal(true);
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Finished Good & Register Test",
      });
    }
  };

  const validationSchema = Yup.object().shape({
    Comment: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Comment: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response = await RegisterTestApi.confirmFDSendRequestToCancel({
          ID_Register_Test: registerTestData.ID_Register_Test,
          Season: registerTestData.Season,
          Article: registerTestData.Article,
          Lab_No: registerTestData.Lab_No,
          Comment: data.Comment,
        });

        if (response.data.status === 200) {
          setRefreshKey((oldKey: any) => oldKey + 1);
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
          setOpenModal(false);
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
    if (getNameColumn === "Booking_Date") {
      onSendRequestToCancel();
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
        style={{ width: "450px" }}
      >
        <form onSubmit={formik.handleSubmit}>
          <ModalHeader setOpenModal={setOpenModal}>
            Send request to cancel
          </ModalHeader>
          <ModalBody>
            <TextArea
              label="Comment"
              name="Comment"
              rows={2}
              value={formik.values.Comment}
              onChange={formik.handleChange}
              helperText={
                formik.errors.Comment && formik.touched.Comment
                  ? formik.errors.Comment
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

export default ConfirmFD;
