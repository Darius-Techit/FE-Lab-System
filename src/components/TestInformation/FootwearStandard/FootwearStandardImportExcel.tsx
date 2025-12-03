import * as Yup from "yup";
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import { Toast } from "../../../utils/helper/Toasts";
import Modal from "../../Modal/Modal";
import ModalBody from "../../Modal/ModalBody";
import ModalFooter from "../../Modal/ModalFooter";
import ModalHeader from "../../Modal/ModalHeader";

import { FootwearStandardImportExcelProps } from "../../../utils/props/FootwearStandard";
import FootwearStandardUploadFile from "./FootwearStandardUploadFile/FootwearStandardUploadFile";
import FootwearStandardApi from "../../../api/FootwearStandard/FootwearStandard";

import IMPORT_EXCEL_SAMPLE from "../../../assets/file_documents/test_infomation/Sample.xlsx";

const FootwearStandardImportExcel = ({
  modal,
  setModal,
  setRefreshKey,
}: FootwearStandardImportExcelProps) => {
  const [resetKeys, setResetKeys] = useState<Record<string, number>>({
    file: 0,
  });

  // ACTION
  const validationSchema = Yup.object().shape({
    file: Yup.string().required("Please do not leave blank!"),
  });

  const formik = useFormik({
    initialValues: {
      file: null as any,
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response = await FootwearStandardApi.importDataFootwearStandard(
          data
        );

        if (response.status === 201) {
          setModal(!modal);
          setRefreshKey((oldKey: any) => oldKey + 1);
          Toast.fire({
            icon: "success",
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

  const handleChangeUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const parts = file.name.split(".");
      const checkFile = parts[parts.length - 1];
      if (["xls", "xlsx"].includes(checkFile)) {
        formik.setFieldValue("file", e.target.files?.[0]);
      } else {
        return Toast.fire({
          icon: "error",
          title: "Please upload a Excel file!",
        });
      }
    }
  };
  // ACTION

  useEffect(() => {
    if (!modal) {
      const updatedKeys: Record<string, number> = {};
      const fileFields = Object.keys(resetKeys);

      fileFields.forEach((field) => {
        formik.setFieldValue(field, null);
        updatedKeys[field] = resetKeys[field] + 1;
      });

      setResetKeys(updatedKeys);
      formik.resetForm();
    }
  }, [modal]);

  return (
    <Modal
      alignModel="center"
      classNameWidth="w-[650px]"
      openModal={modal}
      setOpenModal={setModal}
    >
      <form onSubmit={formik.handleSubmit}>
        <ModalHeader setOpenModal={setModal}>Import Excel</ModalHeader>
        <ModalBody>
          <a
            href={IMPORT_EXCEL_SAMPLE}
            className="font-bold uppercase float-right text-[#f40003] tracking-widest"
            download
          >
            File template
          </a>
          <FootwearStandardUploadFile
            label={"File (Excel)"}
            name="file"
            fileTypes=".xls, .xlsx"
            onChange={handleChangeUploadFile}
            value={formik.values.file}
            helperText={
              formik.errors.file && formik.touched.file
                ? formik.errors.file
                : null
            }
            resetKey={resetKeys.file}
          />
        </ModalBody>
        <ModalFooter setOpenModal={setModal} />
      </form>
    </Modal>
  );
};

export default FootwearStandardImportExcel;
