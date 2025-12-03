import * as Yup from "yup";
import { useFormik } from "formik";

import { Toast } from "../../../../utils/helper/Toasts";
import { BISFormProps } from "../../../../utils/props/NationalMetrologyAccrediationBIS";

import cuid from "cuid";
import Modal from "../../../Modal/Modal";
import ModalHeader from "../../../Modal/ModalHeader";
import ModalBody from "../../../Modal/ModalBody";
import ModalFooter from "../../../Modal/ModalFooter";
import Input from "../../../common/Input";
import Select from "../../../common/Select";

import dayjs from "dayjs";
import { DatePicker } from "antd";

import {
  NATIONAL_METROLOGY_ACCREDIATION_BIS_STATUS,
  NATIONAL_METROLOGY_ACCREDIATION_BIS_TYPE_DATE,
} from "../../../../utils/contanst/NationalMetrologyAccrediationBIS";
import NationalMetrologyAccrediationBISApi from "../../../../api/NationalMetrologyAccrediationBIS/NationalMetrologyAccrediationBIS";
import { useEffect } from "react";

const BISForm = ({
  modal,
  setModal,
  checkFunction,
  data,
  setRefreshKey,
}: BISFormProps) => {
  const validationSchema = Yup.object().shape({
    IS_Code: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      ID: checkFunction === "edit" ? data.ID : cuid(),
      IS_Code: checkFunction === "edit" ? data.IS_Code : "",
      Indian_Standard: checkFunction === "edit" ? data.Indian_Standard : "",
      ISO: checkFunction === "edit" ? data.ISO : "",
      Shoe_Type: checkFunction === "edit" ? data.Shoe_Type : "",
      Type_Date: checkFunction === "edit" ? data.Type_Date : "",
      Reaffirmed_Year: checkFunction === "edit" ? data.Reaffirmed_Year : "",
      No_Of_Amendments: checkFunction === "edit" ? data.No_Of_Amendments : "",
      Status: checkFunction === "edit" ? data.Status : "",
    },
    validationSchema,
    onSubmit: async (formData) => {
      try {
        if (checkFunction === "edit") {
          // const response = await NationalMetrologyAccrediationBISApi.updateBIS({
          //   ...formData,
          //   Reaffirmed_Year:
          //     formData.Reaffirmed_Year === "" ? dayjs() : formData.Reaffirmed_Year,
          // });
          const response = await NationalMetrologyAccrediationBISApi.updateBIS({
            ...formData,
            Reaffirmed_Year:
              formData.Reaffirmed_Year === ""
                ? formik.values.Type_Date === "year"
                  ? dayjs().format("YYYY")
                  : formik.values.Type_Date === "year-month"
                  ? dayjs().format("YYYY-MM")
                  : dayjs().format("YYYY-MM-DD")
                : formik.values.Type_Date === "year"
                ? dayjs(formData.Reaffirmed_Year).format("YYYY")
                : formik.values.Type_Date === "year-month"
                ? dayjs(formData.Reaffirmed_Year).format("YYYY-MM")
                : dayjs(formData.Reaffirmed_Year).format("YYYY-MM-DD"),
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
          const response = await NationalMetrologyAccrediationBISApi.addBIS({
            ...formData,
            Reaffirmed_Year:
              formData.Reaffirmed_Year === ""
                ? formik.values.Type_Date === "year"
                  ? dayjs().format("YYYY")
                  : formik.values.Type_Date === "year-month"
                  ? dayjs().format("YYYY-MM")
                  : dayjs().format("YYYY-MM-DD")
                : formik.values.Type_Date === "year"
                ? dayjs(formData.Reaffirmed_Year).format("YYYY")
                : formik.values.Type_Date === "year-month"
                ? dayjs(formData.Reaffirmed_Year).format("YYYY-MM")
                : dayjs(formData.Reaffirmed_Year).format("YYYY-MM-DD"),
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
      formik.setFieldValue("ID", cuid());
    } else {
      formik.setFieldValue("ID", data.ID);
      formik.setFieldValue("IS_Code", data.IS_Code);
      formik.setFieldValue("Indian_Standard", data.Indian_Standard);
      formik.setFieldValue("ISO", data.ISO);
      formik.setFieldValue("Shoe_Type", data.Shoe_Type);
      formik.setFieldValue("Type_Date", data.Type_Date);
      formik.setFieldValue("Reaffirmed_Year", data.Reaffirmed_Year);
      formik.setFieldValue("No_Of_Amendments", data.No_Of_Amendments);
      formik.setFieldValue("Status", data.Status);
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
          <div className="grid grid-cols-3 md:grid-cols-1 gap-3">
            <div>
              <Input
                label={"IS Code"}
                name="IS_Code"
                type="text"
                value={formik.values.IS_Code}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.IS_Code && formik.touched.IS_Code
                    ? formik.errors.IS_Code
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"Indian Standard"}
                name="Indian_Standard"
                type="text"
                value={formik.values.Indian_Standard}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Indian_Standard &&
                  formik.touched.Indian_Standard
                    ? formik.errors.Indian_Standard
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"ISO"}
                name="ISO"
                type="text"
                value={formik.values.ISO}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.ISO && formik.touched.ISO
                    ? formik.errors.ISO
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Input
                label={"Shoe Type"}
                name="Shoe_Type"
                type="text"
                value={formik.values.Shoe_Type}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Shoe_Type && formik.touched.Shoe_Type
                    ? formik.errors.Shoe_Type
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Select
                label={"Type Date"}
                name="Type_Date"
                options={NATIONAL_METROLOGY_ACCREDIATION_BIS_TYPE_DATE}
                classNameLabel={"mb-2 tracking-wide"}
                value={formik.values.Type_Date}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Type_Date && formik.touched.Type_Date
                    ? formik.errors.Type_Date
                    : null
                }
              />
            </div>
            {formik.values.Type_Date !== "" && (
              <>
                <div>
                  <label className="block whitespace-nowrap font-medium mb-2 tracking-wide">
                    Reaffirmed Year
                  </label>
                  {formik.values.Type_Date === "year" ? (
                    <DatePicker
                      name="Reaffirmed_Year"
                      className="h-[39px] w-full "
                      value={
                        formik.values.Reaffirmed_Year === ""
                          ? dayjs()
                          : dayjs(formik.values.Reaffirmed_Year)
                      }
                      picker="year"
                      onChange={(_, dateString) => {
                        formik.setFieldValue("Reaffirmed_Year", dateString);
                      }}
                    />
                  ) : formik.values.Type_Date === "year-month" ? (
                    <DatePicker
                      name="Reaffirmed_Year"
                      className="h-[39px] w-full "
                      value={
                        formik.values.Reaffirmed_Year === ""
                          ? dayjs()
                          : dayjs(formik.values.Reaffirmed_Year)
                      }
                      picker="month"
                      onChange={(_, dateString) => {
                        formik.setFieldValue("Reaffirmed_Year", dateString);
                      }}
                    />
                  ) : (
                    <DatePicker
                      name="Reaffirmed_Year"
                      className="h-[39px] w-full "
                      value={
                        formik.values.Reaffirmed_Year === ""
                          ? dayjs()
                          : dayjs(formik.values.Reaffirmed_Year)
                      }
                      onChange={(_, dateString) => {
                        formik.setFieldValue("Reaffirmed_Year", dateString);
                      }}
                    />
                  )}

                  <div className="text-red-600 text-xs">
                    {formik.errors.Reaffirmed_Year &&
                    formik.touched.Reaffirmed_Year
                      ? formik.errors.Reaffirmed_Year
                      : null}
                  </div>
                </div>
              </>
            )}
            <div>
              <Input
                label={"No. of Amendments"}
                name="No_Of_Amendments"
                type="text"
                value={formik.values.No_Of_Amendments}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.No_Of_Amendments &&
                  formik.touched.No_Of_Amendments
                    ? formik.errors.No_Of_Amendments
                    : null
                }
                classNameLabel={"mb-2 tracking-wide"}
              />
            </div>
            <div>
              <Select
                label={"Status"}
                name="Status"
                options={NATIONAL_METROLOGY_ACCREDIATION_BIS_STATUS}
                classNameLabel={"mb-2 tracking-wide"}
                value={formik.values.Status}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Status && formik.touched.Status
                    ? formik.errors.Status
                    : null
                }
              />
            </div>
          </div>
        </ModalBody>
        <ModalFooter setOpenModal={setModal} />
      </form>
    </Modal>
  );
};

export default BISForm;
