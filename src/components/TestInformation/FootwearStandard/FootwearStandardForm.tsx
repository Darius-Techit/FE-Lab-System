import * as Yup from "yup";
import { useFormik } from "formik";

import { useEffect } from "react";

import { FootwearStandardFormProps } from "../../../utils/props/FootwearStandard";
import Modal from "../../Modal/Modal";
import ModalHeader from "../../Modal/ModalHeader";
import ModalBody from "../../Modal/ModalBody";
import ModalFooter from "../../Modal/ModalFooter";
import TextArea from "../../common/TextArea";
import Input from "../../common/Input";

import dayjs from "dayjs";
import { DatePicker } from "antd";

import { Toast } from "../../../utils/helper/Toasts";
import FootwearStandardApi from "../../../api/FootwearStandard/FootwearStandard";

const FootwearStandardForm = ({
  modal,
  setModal,
  checkFunction,
  data,
  setRefreshKey,
}: FootwearStandardFormProps) => {
  const validationSchema = Yup.object().shape({
    Document_ID: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Document_ID: checkFunction === "edit" ? data.Document_ID : "",
      CTQ_Classification:
        checkFunction === "edit" ? data.CTQ_Classification : "",
      Old_Code: checkFunction === "edit" ? data.Old_Code : "",
      Document_Content: checkFunction === "edit" ? data.Document_Content : "",
      Version: checkFunction === "edit" ? data.Version : "",
      Status: checkFunction === "edit" ? data.Status : "",
      Latest_Updated_Date:
        checkFunction === "edit"
          ? data.Latest_Updated_Date
          : new Date().toISOString().slice(0, 10),
      Updated_Contents: checkFunction === "edit" ? data.Updated_Contents : "",
      Modified_By: checkFunction === "edit" ? data.Modified_By : "",
      Modified:
        checkFunction === "edit"
          ? data.Modified
          : new Date().toISOString().slice(0, 10),
      Created_By: checkFunction === "edit" ? data.Created_By : "",
      Doublicate: checkFunction === "edit" ? data.Doublicate : "",
    },
    validationSchema,
    onSubmit: async (formData) => {
      try {
        if (checkFunction === "edit") {
          const response = await FootwearStandardApi.updateFootwearStandard({
            ...formData,
            Latest_Updated_Date:
              formData.Latest_Updated_Date === ""
                ? new Date().toISOString().slice(0, 10)
                : data.Latest_Updated_Date,
            Modified:
              formData.Modified === ""
                ? new Date().toISOString().slice(0, 10)
                : data.Modified,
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
        } else {
          const response = await FootwearStandardApi.addFootwearStandard({
            ...formData,
            Latest_Updated_Date:
              formData.Latest_Updated_Date === ""
                ? new Date().toISOString().slice(0, 10)
                : data.Latest_Updated_Date,
            Modified:
              formData.Modified === ""
                ? new Date().toISOString().slice(0, 10)
                : data.Modified,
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
      formik.setFieldValue("Document_ID", data.Document_ID);
      formik.setFieldValue("CTQ_Classification", data.CTQ_Classification);
      formik.setFieldValue("Old_Code", data.Old_Code);
      formik.setFieldValue("Document_Content", data.Document_Content);
      formik.setFieldValue("Version", data.Version);
      formik.setFieldValue("Status", data.Status);
      formik.setFieldValue("Latest_Updated_Date", data.Latest_Updated_Date);
      formik.setFieldValue("Updated_Contents", data.Updated_Contents);
      formik.setFieldValue("Modified_By", data.Modified_By);
      formik.setFieldValue("Modified", data.Modified);
      formik.setFieldValue("Created_By", data.Created_By);
      formik.setFieldValue("Doublicate", data.Doublicate);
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
            ? "Add Footwear Standard"
            : "Edit Footwear Standard"}
        </ModalHeader>
        <ModalBody>
          <div className="grid grid-cols-4 gap-3">
            <div>
              <Input
                label={"Document ID"}
                name="Document_ID"
                type="text"
                value={formik.values.Document_ID}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Document_ID && formik.touched.Document_ID
                    ? formik.errors.Document_ID
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
                readonly={checkFunction === "edit" ? true : false}
              />
            </div>
            <div>
              <Input
                label={"CTQ Classification"}
                name="CTQ_Classification"
                type="text"
                value={formik.values.CTQ_Classification}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.CTQ_Classification &&
                  formik.touched.CTQ_Classification
                    ? formik.errors.CTQ_Classification
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"Old Code"}
                name="Old_Code"
                type="text"
                value={formik.values.Old_Code}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Old_Code && formik.touched.Old_Code
                    ? formik.errors.Old_Code
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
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
                label={"Version"}
                name="Version"
                type="text"
                value={formik.values.Version}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Version && formik.touched.Version
                    ? formik.errors.Version
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"Status"}
                name="Status"
                type="text"
                value={formik.values.Status}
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
              <label className="block whitespace-nowrap font-medium mb-2 tracking-wide">
                Latest Updated Date
              </label>
              <DatePicker
                name="Latest_Updated_Date"
                className="h-[39px] w-full "
                value={
                  formik.values.Latest_Updated_Date === ""
                    ? dayjs()
                    : dayjs(formik.values.Latest_Updated_Date)
                }
                onChange={(_, dateString) => {
                  formik.setFieldValue("Latest_Updated_Date", dateString);
                }}
              />

              <div className="text-red-600 text-xs">
                {formik.errors.Latest_Updated_Date &&
                formik.touched.Latest_Updated_Date
                  ? formik.errors.Latest_Updated_Date
                  : null}
              </div>
            </div>
            <div>
              <Input
                label={"Modified By"}
                name="Modified_By"
                type="text"
                value={formik.values.Modified_By}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Modified_By && formik.touched.Modified_By
                    ? formik.errors.Modified_By
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <label className="block whitespace-nowrap font-medium mb-2 tracking-wide">
                Modified
              </label>
              <DatePicker
                name="Modified"
                className="h-[39px] w-full "
                value={
                  formik.values.Modified === ""
                    ? dayjs()
                    : dayjs(formik.values.Modified)
                }
                onChange={(_, dateString) => {
                  formik.setFieldValue("Modified", dateString);
                }}
              />

              <div className="text-red-600 text-xs">
                {formik.errors.Modified && formik.touched.Modified
                  ? formik.errors.Modified
                  : null}
              </div>
            </div>
            <div>
              <Input
                label={"Created By"}
                name="Created_By"
                type="text"
                value={formik.values.Created_By}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Created_By && formik.touched.Created_By
                    ? formik.errors.Created_By
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"Doublicate"}
                name="Doublicate"
                type="text"
                value={formik.values.Doublicate}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Doublicate && formik.touched.Doublicate
                    ? formik.errors.Doublicate
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div className="col-span-4">
              <TextArea
                label={"Updated Contents"}
                name="Updated_Contents"
                rows={4}
                value={formik.values.Updated_Contents}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Updated_Contents &&
                  formik.touched.Updated_Contents
                    ? formik.errors.Updated_Contents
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

export default FootwearStandardForm;
