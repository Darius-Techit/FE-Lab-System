import * as Yup from "yup";
import { useFormik } from "formik";

import { useEffect } from "react";

import { Toast } from "../../../../utils/helper/Toasts";
import { CMAFormProps } from "../../../../utils/props/NationalMetrologyAccrediationCMA";

import Modal from "../../../Modal/Modal";
import ModalHeader from "../../../Modal/ModalHeader";
import ModalBody from "../../../Modal/ModalBody";
import ModalFooter from "../../../Modal/ModalFooter";
import Input from "../../../common/Input";

import cuid from "cuid";
import NationalMetrologyAccrediationCMAApi from "../../../../api/NationalMetrologyAccrediationCMA/NationalMetrologyAccrediationCMA";

const CMAForm = ({
  modal,
  setModal,
  checkFunction,
  data,
  setRefreshKey,
}: CMAFormProps) => {
  const validationSchema = Yup.object().shape({
    CMA_Code: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      ID: checkFunction === "edit" ? data.ID : cuid(),
      CMA_Code: checkFunction === "edit" ? data.CMA_Code : "",
      CMA_Categories: checkFunction === "edit" ? data.CMA_Categories : "",
      Sport_Category: checkFunction === "edit" ? data.Sport_Category : "",
      Intended_Use: checkFunction === "edit" ? data.Intended_Use : "",
    },
    validationSchema,
    onSubmit: async (formData) => {
      try {
        if (checkFunction === "edit") {
          const response = await NationalMetrologyAccrediationCMAApi.updateCMA(
            formData
          );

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
        } else {
          const response = await NationalMetrologyAccrediationCMAApi.addCMA(
            formData
          );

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
    if (checkFunction === "add") {
      formik.resetForm();
      formik.setFieldValue("ID", cuid());
    } else {
      formik.setFieldValue("ID", data.ID);
      formik.setFieldValue("CMA_Code", data.CMA_Code);
      formik.setFieldValue("CMA_Categories", data.CMA_Categories);
      formik.setFieldValue("Sport_Category", data.Sport_Category);
      formik.setFieldValue("Intended_Use", data.Intended_Use);
    }
  }, [data, modal, checkFunction]);

  return (
    <Modal
      alignModel="center"
      classNameWidth="w-[650px]"
      openModal={modal}
      setOpenModal={setModal}
    >
      <form onSubmit={formik.handleSubmit}>
        <ModalHeader setOpenModal={setModal}>
          {checkFunction === "add"
            ? "Add National Metrology Accrediation (CMA)"
            : "Edit National Metrology Accrediation (CMA)"}
        </ModalHeader>
        <ModalBody>
          <div className="grid grid-cols-2 md:grid-cols-1  gap-3">
            <div>
              <Input
                label={"CMA Code"}
                name="CMA_Code"
                type="text"
                value={formik.values.CMA_Code}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.CMA_Code && formik.touched.CMA_Code
                    ? formik.errors.CMA_Code
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"CMA Categories"}
                name="CMA_Categories"
                type="text"
                value={formik.values.CMA_Categories}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.CMA_Categories && formik.touched.CMA_Categories
                    ? formik.errors.CMA_Categories
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"Sport Category"}
                name="Sport_Category"
                type="text"
                value={formik.values.Sport_Category}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Sport_Category && formik.touched.Sport_Category
                    ? formik.errors.Sport_Category
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"Intended Use"}
                name="Intended_Use"
                type="text"
                value={formik.values.Intended_Use}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Intended_Use && formik.touched.Intended_Use
                    ? formik.errors.Intended_Use
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter setOpenModal={setModal} />
      </form>
    </Modal>
  );
};

export default CMAForm;
