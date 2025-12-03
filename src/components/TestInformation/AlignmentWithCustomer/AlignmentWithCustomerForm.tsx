import * as Yup from "yup";
import cuid from "cuid";

import { useFormik } from "formik";
import { AlignmentWithCustomerFormProps } from "../../../utils/props/AlignmentWithCustomer";
import Input from "../../common/Input";
import Modal from "../../Modal/Modal";
import ModalBody from "../../Modal/ModalBody";
import ModalFooter from "../../Modal/ModalFooter";
import ModalHeader from "../../Modal/ModalHeader";
import Select from "../../common/Select";
import {
  ALIGNMENT_WITH_CUSTOMER_CLASSIFICATION,
  ALIGNMENT_WITH_CUSTOMER_STATUS,
  ALIGNMENT_WITH_CUSTOMER_TYPE,
} from "../../../utils/contanst/AlignmentWithCustomer";
import { Toast } from "../../../utils/helper/Toasts";
import { useEffect } from "react";
import AlignmentWithCustomerApi from "../../../api/AlignmentWithCustomer/AlignmentWithCustomer";
import { DatePicker } from "antd";
import dayjs from "dayjs";

const AlignmentWithCustomerForm = ({
  modal,
  setModal,
  checkFunction,
  data,
  setRefreshKey,
}: AlignmentWithCustomerFormProps) => {
  const validationSchema = Yup.object().shape({
    Classification: Yup.string().required("Please do not leave it blank!"),
    Classification_Others: Yup.string().when(
      "Classification",
      (Classification: any, schema) => {
        return Classification.includes("Others (Can be type)")
          ? schema.required("Please do not leave it blank!")
          : schema;
      }
    ),
    // Document_Content: Yup.string().required("Please do not leave it blank!"),
    // Amendment_Content: Yup.string().required("Please do not leave it blank!"),
    // Product_Name: Yup.string().required("Please do not leave it blank!"),
    // Model_ID: Yup.string().required("Please do not leave it blank!"),
    // Article: Yup.string().required("Please do not leave it blank!"),
    // Status: Yup.string().required("Please do not leave it blank!"),
    // LO_Alignment: Yup.string().required("Please do not leave it blank!"),
    // Alignment_Date: Yup.string().required("Please do not leave it blank!"),
    // Type: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      ID: checkFunction === "edit" ? data.ID : cuid(),
      Classification: checkFunction === "edit" ? data.Classification : "",
      Classification_Others:
        checkFunction === "edit" ? data.Classification_Others : "",
      Document_Content: checkFunction === "edit" ? data.Document_Content : "",
      Amendment_Content: checkFunction === "edit" ? data.Amendment_Content : "",
      Product_Name: checkFunction === "edit" ? data.Product_Name : "",
      Model_ID: checkFunction === "edit" ? data.Model_ID : "",
      Article: checkFunction === "edit" ? data.Article : "",
      Status: checkFunction === "edit" ? data.Status : "",
      LO_Alignment: checkFunction === "edit" ? data.LO_Alignment : "",
      Alignment_Date:
        checkFunction === "edit"
          ? data.Alignment_Date
          : new Date().toISOString().slice(0, 10),
      Type: checkFunction === "edit" ? data.Type : "",
    },
    validationSchema,
    onSubmit: async (formData) => {
      try {
        if (checkFunction === "edit") {
          const response =
            await AlignmentWithCustomerApi.updateAlignmentWithCustomer(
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
          const response =
            await AlignmentWithCustomerApi.addAlignmentWithCustomer(formData);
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
    } else {
      formik.setFieldValue("ID", data.ID);
      formik.setFieldValue("Classification", data.Classification);
      formik.setFieldValue("Classification_Others", data.Classification_Others);
      formik.setFieldValue("Document_Content", data.Document_Content);
      formik.setFieldValue("Amendment_Content", data.Amendment_Content);
      formik.setFieldValue("Product_Name", data.Product_Name);
      formik.setFieldValue("Model_ID", data.Model_ID);
      formik.setFieldValue("Article", data.Article);
      formik.setFieldValue("Status", data.Status);
      formik.setFieldValue("LO_Alignment", data.LO_Alignment);
      formik.setFieldValue("Alignment_Date", data.Alignment_Date);
      formik.setFieldValue("Type", data.Type);
    }
  }, [data, modal, checkFunction]);

  return (
    <Modal
      alignModel="center"
      classNameWidth="w-[850px]"
      openModal={modal}
      setOpenModal={setModal}
    >
      <form onSubmit={formik.handleSubmit}>
        <ModalHeader setOpenModal={setModal}>
          {checkFunction === "add"
            ? "Add Alignment With Customer"
            : "Edit Alignment With Customer"}
        </ModalHeader>
        <ModalBody>
          <div className="grid grid-cols-4 gap-3">
            <div>
              <Select
                label={"Classification"}
                name="Classification"
                options={ALIGNMENT_WITH_CUSTOMER_CLASSIFICATION}
                onChange={formik.handleChange}
                value={formik.values.Classification}
                helperText={
                  formik.errors.Classification && formik.touched.Classification
                    ? formik.errors.Classification
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            {formik.values.Classification === "Others (Can be type)" && (
              <div>
                <Input
                  label={""}
                  name="Classification_Others"
                  type="text"
                  customClassNameInput="mt-7"
                  onChange={formik.handleChange}
                  value={formik.values.Classification_Others}
                  helperText={
                    formik.errors.Classification_Others &&
                    formik.touched.Classification_Others
                      ? formik.errors.Classification_Others
                      : null
                  }
                  classNameLabel={"mb-2 tracking-wide"}
                />
              </div>
            )}
            <div>
              <Input
                label={"Document Content"}
                name="Document_Content"
                type="text"
                value={formik.values.Document_Content}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Document_Content &&
                  formik.touched.Document_Content
                    ? formik.errors.Document_Content
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>

            <div>
              <Input
                label={"Amendment Content"}
                name="Amendment_Content"
                type="text"
                value={formik.values.Amendment_Content}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Amendment_Content &&
                  formik.touched.Amendment_Content
                    ? formik.errors.Amendment_Content
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>

            <div>
              <Input
                label={"Product Name"}
                name="Product_Name"
                type="text"
                value={formik.values.Product_Name}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Product_Name && formik.touched.Product_Name
                    ? formik.errors.Product_Name
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"Model ID"}
                name="Model_ID"
                type="text"
                value={formik.values.Model_ID}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Model_ID && formik.touched.Model_ID
                    ? formik.errors.Model_ID
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"Article"}
                name="Article"
                type="text"
                value={formik.values.Article}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Article && formik.touched.Article
                    ? formik.errors.Article
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Select
                label={"Status"}
                name="Status"
                value={formik.values.Status}
                options={ALIGNMENT_WITH_CUSTOMER_STATUS}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Status && formik.touched.Status
                    ? formik.errors.Status
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"LO Alignment"}
                name="LO_Alignment"
                type="text"
                value={formik.values.LO_Alignment}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.LO_Alignment && formik.touched.LO_Alignment
                    ? formik.errors.LO_Alignment
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <label className="block whitespace-nowrap font-medium mb-2 tracking-wide">
                Alignment Date
              </label>
              <DatePicker
                name="Date_To"
                className="h-[39px] w-full "
                value={
                  formik.values.Alignment_Date === ""
                    ? dayjs()
                    : dayjs(formik.values.Alignment_Date)
                }
                onChange={(_, dateString) => {
                  formik.setFieldValue("Alignment_Date", dateString);
                }}
              />

              <div className="text-red-600 text-xs">
                {formik.errors.Alignment_Date && formik.touched.Alignment_Date
                  ? formik.errors.Alignment_Date
                  : null}
              </div>
            </div>
            <div>
              <Select
                label={"Type"}
                name="Type"
                value={formik.values.Type}
                options={ALIGNMENT_WITH_CUSTOMER_TYPE}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Type && formik.touched.Type
                    ? formik.errors.Type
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

export default AlignmentWithCustomerForm;
