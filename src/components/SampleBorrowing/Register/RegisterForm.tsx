import * as Yup from "yup";
import { useEffect } from "react";
import { useFormik } from "formik";
import { Toast } from "../../../utils/helper/Toasts";
import { RegisterFormProps } from "../../../utils/props/SampleBorrowing";
import { IRegisterForm } from "../../../utils/interface/SampleBorrowing";

import Modal from "../../Modal/Modal";
import ModalHeader from "../../Modal/ModalHeader";
import ModalBody from "../../Modal/ModalBody";
import ModalFooter from "../../Modal/ModalFooter";
import Input from "../../common/Input";
import CheckBox from "../../common/CheckBox";
import TextArea from "../../common/TextArea";
import SampleBorrowingApi from "../../../api/SampleBorrowing/SampleBorrowing";

const RegisterForm = ({
  data,
  modal,
  setModal,
  setRefreshKey,
}: RegisterFormProps) => {
  const validationSchema = Yup.object().shape({
    Cartoon_No: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Cartoon_No: data.Cartoon_No ? data.Cartoon_No : "",
      Destroy: data.Destroy ? data.Destroy : false,
      Remark: data.Remark ? data.Remark : "",
    },
    validationSchema,
    onSubmit: async (formData: IRegisterForm) => {
      try {
        const response = await SampleBorrowingApi.updateRegister(
          data.ID_Register_Test,
          data.Lab_No,
          formData
        );

        if (response.status === 200) {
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

  useEffect(() => {
    formik.resetForm();

    if (data) {
      formik.setFieldValue(
        "Cartoon_No",
        data.Cartoon_No ? data.Cartoon_No : ""
      );
      formik.setFieldValue("Destroy", data.Destroy ? data.Destroy : false);
      formik.setFieldValue("Remark", data.Remark ? data.Remark : "");
    }
  }, [data, modal]);

  return (
    <Modal
      alignModel="center"
      classNameWidth="w-[550px]"
      openModal={modal}
      setOpenModal={setModal}
    >
      <form onSubmit={formik.handleSubmit}>
        <ModalHeader setOpenModal={setModal}>
          <span className="text-red-600">
            {data.Lab_No} - {data.Article}
          </span>
        </ModalHeader>
        <ModalBody>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Input
                label={"Cartoon No"}
                type="text"
                name="Cartoon_No"
                value={formik.values.Cartoon_No}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Cartoon_No && formik.touched.Cartoon_No
                    ? formik.errors.Cartoon_No
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
                customClassNameInput={"dark:bg-[#202940] dark:text-white"}
              />
            </div>
            <div></div>
            <div>
              <CheckBox
                label={"Destroy"}
                type="checkbox"
                name="Destroy"
                value={formik.values.Destroy}
                onChange={formik.handleChange}
                classNameLabel={"text-[11px]"}
              />
            </div>
            <div className="col-span-2">
              <TextArea
                label="Remark"
                name="Remark"
                classNameLabel={"mb-2 tracking-wide"}
                rows={2}
                value={formik.values.Remark}
                onChange={formik.handleChange}
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter setOpenModal={setModal} />
      </form>
    </Modal>
  );
};

export default RegisterForm;
