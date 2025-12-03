import { useEffect, useState } from "react";
import { Toast } from "../../../../../../utils/helper/Toasts";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
import { useFormik } from "formik";
import { ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import Button from "../../../../../../components/common/Button";
import Select from "../../../../../../components/common/Select";
import TextArea from "../../../../../../components/common/TextArea";

type Props = {
  dataOfficicalLR: ILimitedReleaseOfficialLR;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  tabName: string;
};

const listReleaseReject = [
  { value: "", name: "" },
  { value: "Reject", name: "Reject" },
  { value: "Release", name: "Release" },
  { value: "To be aligned with LO", name: "To be aligned with LO" },
];

const LabSubValidation = ({
  dataOfficicalLR,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
  tabName,
}: Props) => {
  const [openModalReleaseReject, setOpenModalReleaseReject] =
    useState<boolean>(false);

  useEffect(() => {
    if (getNameColumn === "Release_Reject") {
      formik.resetForm();

      setOpenModalReleaseReject(!openModalReleaseReject);
      formik.setFieldValue(
        "Release_Reject",
        dataOfficicalLR.Release_Reject ? dataOfficicalLR.Release_Reject : ""
      );
      formik.setFieldValue(
        "Release_Reject_Remark",
        dataOfficicalLR.Release_Reject_Remark
          ? dataOfficicalLR.Release_Reject_Remark
          : ""
      );
    }
  }, [getNameColumn, dataOfficicalLR]);

  useEffect(() => {
    if (!openModalReleaseReject) {
      setGetNameColumn("");
    }
  }, [openModalReleaseReject]);

  const formik = useFormik({
    initialValues: {
      Release_Reject: "",
      Release_Reject_Remark: "",
    },
    onSubmit: async (data) => {
      try {
        const response =
          await LimitedReleaseApi.addUploadReleaseRejectOfficialInternalLR({
            ...data,
            ID_Register_Test: dataOfficicalLR.ID_Register_Test,
            Season: dataOfficicalLR.Season,
            Article: dataOfficicalLR.Article,
            Lab_No: dataOfficicalLR.Lab_No,
            Method_Name: dataOfficicalLR.Method_Name,
            tabName: tabName,
          });
        if (response.data.status === 200) {
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
          setOpenModalReleaseReject(!openModalReleaseReject);
          setRefreshKey((oldKey: any) => oldKey + 1);
        } else {
          Toast.fire({
            icon: "error",
            title: response.data.message,
          });
          setRefreshKey((oldKey: any) => oldKey + 1);
        }
      } catch (error) {
        console.log(error);
      }
    },
  });

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalReleaseReject}
        setOpenModal={setOpenModalReleaseReject}
        style={{ width: "300px" }}
      >
        <ModalHeader setOpenModal={setOpenModalReleaseReject}>
          Lab Sup. Validation
        </ModalHeader>
        <form onSubmit={formik.handleSubmit}>
          <ModalBody>
            <Select
              label={"Lab Sup. Validation"}
              name="Release_Reject"
              options={listReleaseReject}
              value={formik.values.Release_Reject}
              onChange={formik.handleChange}
            />
            {formik.values.Release_Reject === "Reject" && (
              <TextArea
                label="Remark"
                name="Release_Reject_Remark"
                rows={2}
                value={formik.values.Release_Reject_Remark}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Release_Reject_Remark &&
                  formik.touched.Release_Reject_Remark
                    ? formik.errors.Release_Reject_Remark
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
              onClick={() => setOpenModalReleaseReject(!openModalReleaseReject)}
            />
          </div>
        </form>
      </Modal>
    </>
  );
};

export default LabSubValidation;
