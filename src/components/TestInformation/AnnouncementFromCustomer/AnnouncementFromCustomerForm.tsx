import * as Yup from "yup";
import cuid from "cuid";

import { useFormik } from "formik";
import { AnnouncementFromCustomerFormProps } from "../../../utils/props/AnnouncementFromCustomer";
import { Toast } from "../../../utils/helper/Toasts";

import Modal from "../../Modal/Modal";
import ModalHeader from "../../Modal/ModalHeader";
import ModalBody from "../../Modal/ModalBody";
import Input from "../../common/Input";
import Select from "../../common/Select";
import {
  ANNOUNCEMENT_FROM_CUSTOMER_CLASSIFICATION,
  ANNOUNCEMENT_FROM_CUSTOMER_STATUS,
  ANNOUNCEMENT_FROM_CUSTOMER_TYPE,
} from "../../../utils/contanst/AnnouncementFromCustomer";
import DatePicker from "antd/es/date-picker";
import dayjs from "dayjs";
import ModalFooter from "../../Modal/ModalFooter";
import AnnouncementWithCustomerApi from "../../../api/AnnouncementFromCustomer/AnnouncementFromCustomer";
import { useEffect } from "react";

const AnnouncementFromCustomerForm = ({
  modal,
  setModal,
  checkFunction,
  data,
  setRefreshKey,
}: AnnouncementFromCustomerFormProps) => {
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
  });

  const formik = useFormik({
    initialValues: {
      ID: checkFunction === "edit" ? data.ID : cuid(),
      Classification: checkFunction === "edit" ? data.Classification : "",
      Classification_Others:
        checkFunction === "edit" ? data.Classification_Others : "",
      Announcement_Content:
        checkFunction === "edit" ? data.Announcement_Content : "",
      Amendment_Announcement:
        checkFunction === "edit" ? data.Amendment_Announcement : "",
      Status: checkFunction === "edit" ? data.Status : "",
      Type: checkFunction === "edit" ? data.Type : "",
      Announcement_Date:
        checkFunction === "edit"
          ? data.Announcement_Date
          : new Date().toISOString().slice(0, 10),
    },
    validationSchema,
    onSubmit: async (formData) => {
      try {
        if (checkFunction === "edit") {
          const response =
            await AnnouncementWithCustomerApi.updateAnnouncementFromCustomer(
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
            await AnnouncementWithCustomerApi.addAnnouncementFromCustomer(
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
    } else {
      formik.setFieldValue("ID", data.ID);
      formik.setFieldValue("Classification", data.Classification);
      formik.setFieldValue("Classification_Others", data.Classification_Others);
      formik.setFieldValue("Announcement_Content", data.Announcement_Content);
      formik.setFieldValue(
        "Amendment_Announcement",
        data.Amendment_Announcement
      );
      formik.setFieldValue("Status", data.Status);
      formik.setFieldValue("Type", data.Type);
      formik.setFieldValue("Announcement_Date", data.Announcement_Date);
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
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Select
                label={"Classification"}
                name="Classification"
                options={ANNOUNCEMENT_FROM_CUSTOMER_CLASSIFICATION}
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
                label={"Announcement Content"}
                name="Announcement_Content"
                type="text"
                value={formik.values.Announcement_Content}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Announcement_Content &&
                  formik.touched.Announcement_Content
                    ? formik.errors.Announcement_Content
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"Amendment Announcement"}
                name="Amendment_Announcement"
                type="text"
                value={formik.values.Amendment_Announcement}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Amendment_Announcement &&
                  formik.touched.Amendment_Announcement
                    ? formik.errors.Amendment_Announcement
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
                options={ANNOUNCEMENT_FROM_CUSTOMER_STATUS}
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
              <Select
                label={"Type"}
                name="Type"
                value={formik.values.Type}
                options={ANNOUNCEMENT_FROM_CUSTOMER_TYPE}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Type && formik.touched.Type
                    ? formik.errors.Type
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <label className="block whitespace-nowrap font-medium mb-2 tracking-wide">
                Announcement Date
              </label>
              <DatePicker
                name="Date_To"
                className="h-[39px] w-full "
                value={
                  formik.values.Announcement_Date === ""
                    ? dayjs()
                    : dayjs(formik.values.Announcement_Date)
                }
                onChange={(_, dateString) => {
                  formik.setFieldValue("Announcement_Date", dateString);
                }}
              />

              <div className="text-red-600 text-xs">
                {formik.errors.Announcement_Date &&
                formik.touched.Announcement_Date
                  ? formik.errors.Announcement_Date
                  : null}
              </div>
            </div>
          </div>
        </ModalBody>
        <ModalFooter setOpenModal={setModal} />
      </form>
    </Modal>
  );
};

export default AnnouncementFromCustomerForm;
