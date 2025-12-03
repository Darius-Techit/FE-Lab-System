import { useState, useEffect } from "react";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import { Toast } from "../../../../../../../../../utils/helper/Toasts";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import Button from "../../../../../../../../../components/common/Button";
import Select from "../../../../../../../../../components/common/Select";

import * as Yup from "yup";
import { useFormik } from "formik";
import Input from "../../../../../../../../../components/common/Input";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import TextArea from "../../../../../../../../../components/common/TextArea";

type Props = {
  registerTestData: IRegisterTest;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

const CaseStatusData = [
  {
    name: "",
    value: "",
  },
  {
    name: "Confirm cancellation",
    value: "Confirm cancellation",
  },
  {
    name: "Reject cancellation",
    value: "Reject cancellation",
  },
];

const ListLabComment = [
  { value: "", name: "" },
  {
    value: "Align with LO for Internal Release / Limited Release",
    name: "Align with LO for Internal Release / Limited Release",
  },
  {
    value: "Align with HQ for Factory Disclaimer",
    name: "Align with HQ for Factory Disclaimer",
  },
  {
    value: "Other",
    name: "Other",
  },
];

const CaseStatus = ({
  registerTestData,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  const [openModalCaseStatus, setOpenModalCaseStatus] =
    useState<boolean>(false);

  const validationSchema = Yup.object().shape({
    Case_Status: Yup.string().required("Please do not leave it blank!"),
    Lab_Comment: Yup.string().required("Please do not leave it blank!"),
    // Lab_Remark: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Case_Status: "",
      Lab_Comment: "",
      Lab_Remark: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response = await RegisterTestApi.confirmCaseStatusByLab({
          ID_Register_Test: registerTestData.ID_Register_Test,
          Season: registerTestData.Season,
          Article: registerTestData.Article,
          Lab_No: registerTestData.Lab_No,
          Case_Status: data.Case_Status,
          Lab_Comment: data.Lab_Comment,
          Lab_Remark: data.Lab_Remark,
        });

        if (response.data.status === 200) {
          setRefreshKey((oldKey: any) => oldKey + 1);
          setOpenModalCaseStatus(!openModalCaseStatus);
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
        console.log(error);
      }
      console.log(data);
    },
  });

  useEffect(() => {
    if (getNameColumn === "Case_Status") {
      if (
        ["Request to cancel", "Cancelled", "Reject to cancelled"].includes(
          registerTestData.Case_Status
        )
      ) {
        formik.resetForm();
        setOpenModalCaseStatus(!openModalCaseStatus);
      } else {
        setGetNameColumn("");
        Toast.fire({
          icon: "error",
          title: "Request to cancel or Cancelled only can edit!",
        });
      }
    }
  }, [getNameColumn, registerTestData]);

  useEffect(() => {
    if (!openModalCaseStatus) {
      setGetNameColumn("");
    }
  }, [openModalCaseStatus]);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalCaseStatus}
        setOpenModal={setOpenModalCaseStatus}
        style={{ width: "300px" }}
      >
        <form
          className="relative mt-3 grid grid-cols-1 gap-3"
          onSubmit={formik.handleSubmit}
        >
          <ModalHeader setOpenModal={setOpenModalCaseStatus}>
            Case Status
          </ModalHeader>
          <ModalBody>
            <Input type="hidden" name="ID_Register_Test" />
            <div className="!-mt-7">
              <Select
                label={"Case Status"}
                name="Case_Status"
                options={CaseStatusData}
                classNameLabel=""
                customClassNameSelect="w-full"
                value={formik.values.Case_Status}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Case_Status && formik.touched.Case_Status
                    ? formik.errors.Case_Status
                    : null
                }
              />
              <Select
                label={"Lab Comment"}
                name="Lab_Comment"
                options={ListLabComment}
                classNameLabel={"mt-4"}
                value={formik.values.Lab_Comment}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Lab_Comment && formik.touched.Lab_Comment
                    ? formik.errors.Lab_Comment
                    : null
                }
              />
              {formik.values.Lab_Comment === "Other" && (
                <TextArea
                  label="Remark"
                  name="Lab_Remark"
                  rows={2}
                  value={formik.values.Lab_Remark}
                  onChange={formik.handleChange}
                  classNameLabel={"mt-3 !text-[12px]"}
                  helperText={
                    formik.errors.Lab_Remark && formik.touched.Lab_Remark
                      ? formik.errors.Lab_Remark
                      : null
                  }
                />
              )}
            </div>
          </ModalBody>
          <div className="flex gap-2 justify-end items-center px-4 pt-4 pb-2 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
            <Button
              label={"Save"}
              type="submit"
              className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700  hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 text-[10px] px-3 py-2.5 text-center me-2 mb-2"
            />
            <Button
              label={"Cancel"}
              type="button"
              onClick={() => setOpenModalCaseStatus(false)}
              className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-[10px] px-3 py-2.5 text-center me-2 mb-2"
            />
          </div>
        </form>
      </Modal>
    </>
  );
};

export default CaseStatus;
