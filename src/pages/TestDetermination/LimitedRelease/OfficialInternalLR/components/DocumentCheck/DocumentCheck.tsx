import { useEffect, useState } from "react";
import { ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import Button from "../../../../../../components/common/Button";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../../../utils/helper/Toasts";
import Select from "../../../../../../components/common/Select";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
import TextArea from "../../../../../../components/common/TextArea";
import { useFormik } from "formik";

type Props = {
  dataOfficicalLR: ILimitedReleaseOfficialLR;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  tabName: string;
};

const ListDocumentCheck = [
  { value: "", name: "" },
  { value: "Release", name: "Release" },
  { value: "Reject", name: "Reject" },
];

const DocumentCheck = ({
  dataOfficicalLR,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
  tabName,
}: Props) => {
  const [openModalDocumentCheck, setOpenModalDocumentCheck] =
    useState<boolean>(false);

  useEffect(() => {
    if (getNameColumn === "Document_Check") {
      formik.resetForm();

      setOpenModalDocumentCheck(!openModalDocumentCheck);
      formik.setFieldValue(
        "Document_Check",
        dataOfficicalLR.Document_Check ? dataOfficicalLR.Document_Check : ""
      );
      formik.setFieldValue(
        "Document_Check_Remark",
        dataOfficicalLR.Document_Check_Remark
          ? dataOfficicalLR.Document_Check_Remark
          : ""
      );
    }
  }, [getNameColumn, dataOfficicalLR]);

  useEffect(() => {
    if (!openModalDocumentCheck) {
      setGetNameColumn("");
    }
  }, [openModalDocumentCheck]);

  const formik = useFormik({
    initialValues: {
      Document_Check: "",
      Document_Check_Remark: "",
    },
    onSubmit: async (data) => {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, Confirm!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            try {
              const res =
                await LimitedReleaseApi.addUploadDocumentCheckOfficialInternalLR(
                  {
                    ...data,
                    ID_Register_Test: dataOfficicalLR.ID_Register_Test,
                    Season: dataOfficicalLR.Season,
                    Article: dataOfficicalLR.Article,
                    Lab_No: dataOfficicalLR.Lab_No,
                    Method_Name: dataOfficicalLR.Method_Name,
                    tabName: tabName,
                  }
                );
              if (res.data.status === 200) {
                Toast.fire({
                  icon: "success",
                  title: res.data.message,
                });
                setOpenModalDocumentCheck(!openModalDocumentCheck);
                setRefreshKey((oldKey: any) => oldKey + 1);
              } else {
                Toast.fire({
                  icon: "error",
                  title: res.data.message,
                });
                setRefreshKey((oldKey: any) => oldKey + 1);
              }
            } catch (error) {}
          } else {
            setGetNameColumn("");
          }
        });
    },
  });

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalDocumentCheck}
        setOpenModal={setOpenModalDocumentCheck}
        style={{ width: "300px" }}
      >
        <ModalHeader setOpenModal={setOpenModalDocumentCheck}>
          Document Check
        </ModalHeader>
        <form onSubmit={formik.handleSubmit}>
          <ModalBody>
            <Select
              label={"Document Check"}
              name="Document_Check"
              options={ListDocumentCheck}
              value={formik.values.Document_Check}
              onChange={formik.handleChange}
            />
            {formik.values.Document_Check === "Reject" && (
              <TextArea
                label="Remark"
                name="Document_Check_Remark"
                rows={2}
                value={formik.values.Document_Check_Remark}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Document_Check_Remark &&
                  formik.touched.Document_Check_Remark
                    ? formik.errors.Document_Check_Remark
                    : null
                }
              />
            )}
          </ModalBody>
          <div className="flex gap-2 justify-end items-center px-4 pt-4 pb-2 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
            <Button
              label={"Save"}
              type="submit"
              className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
            />
            <Button
              label={"Close"}
              type="button"
              className="text-white bg-gradient-to-r from-[#ff0000] via-[#ff0000] to-[#ff0000] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
              onClick={() => setOpenModalDocumentCheck(!openModalDocumentCheck)}
            />
          </div>
        </form>
      </Modal>
    </>
  );
};

export default DocumentCheck;
