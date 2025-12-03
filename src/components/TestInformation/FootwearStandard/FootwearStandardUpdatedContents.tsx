import * as Yup from "yup";
import { useFormik } from "formik";
import { useEffect } from "react";

import Modal from "../../Modal/Modal";
import ModalHeader from "../../Modal/ModalHeader";
import ModalBody from "../../Modal/ModalBody";
import ModalFooter from "../../Modal/ModalFooter";
import TextArea from "../../common/TextArea";

import { Toast } from "../../../utils/helper/Toasts";
import FootwearStandardApi from "../../../api/FootwearStandard/FootwearStandard";
import { FootwearStandardUpdatedContentProps } from "../../../utils/props/FootwearStandard";

const FootwearStandardUpdatedContents = ({
  modal,
  setModal,
  data,
  setRefreshKey,
}: FootwearStandardUpdatedContentProps) => {
  useEffect(() => {
    if (modal) {
      formik.setFieldValue(
        "Document_ID",
        data.Document_ID ? data.Document_ID : ""
      );
      formik.setFieldValue(
        "Updated_Contents",
        data.Updated_Contents ? data.Updated_Contents : ""
      );
    }
  }, [modal]);

  const validationSchema = Yup.object().shape({
    Updated_Contents: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Document_ID: "",
      Updated_Contents: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response =
          await FootwearStandardApi.updatedContentsFootwearStandard(data);
        if (response.status === 201) {
          setRefreshKey((oldKey: any) => oldKey + 1);
          setModal(!modal);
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
        Toast.fire({
          icon: "error",
          title: error.response.data.message,
        });
      }
    },
  });

  return (
    <Modal
      alignModel="center"
      classNameWidth="w-[450px]"
      openModal={modal}
      setOpenModal={setModal}
    >
      <form onSubmit={formik.handleSubmit}>
        <ModalHeader setOpenModal={setModal}>Updated Contents</ModalHeader>
        <ModalBody>
          <div className="h-[50px] bg-[#c8e8fd] mt-[5px] px-5 py-4 tracking-wider">
            Document ID: {data.Document_ID}
          </div>
          <div>
            <TextArea
              label=""
              name="Updated_Contents"
              rows={5}
              value={formik.values.Updated_Contents}
              onChange={formik.handleChange}
              classNameLabel={"mb-3"}
              helperText={
                formik.errors.Updated_Contents &&
                formik.touched.Updated_Contents
                  ? formik.errors.Updated_Contents
                  : null
              }
            />
          </div>
        </ModalBody>
        <ModalFooter setOpenModal={setModal} />
      </form>
    </Modal>
  );
};

export default FootwearStandardUpdatedContents;
