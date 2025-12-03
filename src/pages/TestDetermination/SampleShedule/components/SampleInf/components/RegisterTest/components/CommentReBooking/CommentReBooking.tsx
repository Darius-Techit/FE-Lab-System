import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import TextArea from "../../../../../../../../../components/common/TextArea";
import ModalFooter from "../../../../../../../../../components/Modal/ModalFooter";
import * as Yup from "yup";
import { useFormik } from "formik";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";

type Props = {
  openModal: boolean;
  setOpenModal: (item: any) => void;
  registerTestData: IRegisterTest;
  setActiveRow: (row: null | number | undefined) => void;
  setGetChooseRow?: (data: any) => void;
  setRefreshKey: (item: any) => void;
};

const CommentReBooking = ({
  openModal,
  setOpenModal,
  registerTestData,
  setActiveRow,
  setGetChooseRow,
  setRefreshKey,
}: Props) => {
  const validationSchema = Yup.object().shape({
    Comment: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Comment: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      const response = await RegisterTestApi.fdReBookingRegisterTest({
        ...data,
        ID_Register_Test: registerTestData.ID_Register_Test,
        Season: registerTestData.Season,
        Article: registerTestData.Article,
        Lab_No: registerTestData.Lab_No,
      });

      if (response.data.status === 200) {
        setRefreshKey((oldKey: any) => oldKey + 1);
        setActiveRow(null);
        if (setGetChooseRow) {
          setGetChooseRow({});
        }
        setOpenModal(false);
      }
      try {
      } catch (error: any) {
        console.log(error);
      }
    },
  });

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={{ width: "450px" }}
      >
        <form onSubmit={formik.handleSubmit}>
          <ModalHeader setOpenModal={setOpenModal}>Re-Booking</ModalHeader>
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

export default CommentReBooking;
