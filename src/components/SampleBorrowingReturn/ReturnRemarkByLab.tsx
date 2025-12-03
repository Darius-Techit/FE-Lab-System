import * as Yup from "yup";
import { useFormik } from "formik";
import { ReturnRemarkByLabProps } from "../../utils/props/SampleBorrowingReturn";
import Modal from "../Modal/Modal";
import ModalBody from "../Modal/ModalBody";
import ModalHeader from "../Modal/ModalHeader";
import ModalFooter from "../Modal/ModalFooter";
import TextArea from "../common/TextArea";
import { Toast } from "../../utils/helper/Toasts";
import SampleBorrowingReturnApi from "../../api/SampleBorrowingReturn/SampleBorrowingReturn";

const ReturnRemarkByLab = ({
  modal,
  setModal,
  data,
  setRefreshKey,
}: ReturnRemarkByLabProps) => {
  const validationSchema = Yup.object().shape({
    Lab_Remark: Yup.string().required("Please do not leave it blank!"),
  });

  // LAB NOTE
  const formik = useFormik({
    initialValues: {
      Lab_Remark: "",
    },
    validationSchema,
    onSubmit: async (dataForm) => {
      try {
        const response =
          await SampleBorrowingReturnApi.noteRemarkByLabReturnInfo({
            ...dataForm,
            ID_Register_Test: data.ID_Register_Test,
            Lab_No: data.Lab_No,
          });

        if (response.status === 201) {
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
          setRefreshKey((oldKey: any) => oldKey + 1);
          setModal(!modal);
        } else {
          Toast.fire({
            icon: "error",
            title: response.data.message,
          });
        }
      } catch (error: any) {
        Toast.fire({
          icon: "error",
          title: error.response.data.message,
        });
      }
    },
  });
  // LAB NOTE

  return (
    <Modal
      alignModel="center"
      classNameWidth="w-[450px]"
      openModal={modal}
      setOpenModal={setModal}
    >
      <form onSubmit={formik.handleSubmit}>
        <ModalHeader setOpenModal={setModal}>Remark By Lab</ModalHeader>
        <ModalBody>
          <TextArea
            label="Remark"
            name="Lab_Remark"
            rows={2}
            value={formik.values.Lab_Remark}
            onChange={formik.handleChange}
            helperText={
              formik.errors.Lab_Remark && formik.touched.Lab_Remark
                ? formik.errors.Lab_Remark
                : null
            }
          />
        </ModalBody>
        <ModalFooter setOpenModal={setModal} />
      </form>
    </Modal>
  );
};

export default ReturnRemarkByLab;
