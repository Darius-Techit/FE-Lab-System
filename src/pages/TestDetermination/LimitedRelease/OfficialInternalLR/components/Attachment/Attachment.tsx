import { useEffect, useState } from "react";
import { Toast } from "../../../../../../utils/helper/Toasts";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
import * as Yup from "yup";
import { useFormik } from "formik";
import { ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import Button from "../../../../../../components/common/Button";
import { IoWarning } from "react-icons/io5";
import UploadFile from "../../../../../../components/common/UploadFile";

type Props = {
  dataOfficicalLR: ILimitedReleaseOfficialLR;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  tabName: string;
};

const Attachment = ({
  dataOfficicalLR,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
  tabName,
}: Props) => {
  const urlFile = "file-url/get-limited-release-attachment?Attachment=";
  const [openModalAttachment, setOpenModalAttachment] =
    useState<boolean>(false);

  const [resetKeys, setResetKeys] = useState<Record<string, number>>({
    Attachment_DTR: 0,
    Attachment_FTR: 0,
    Attachment_FGT: 0,
    Attachment_FIT_Test_Report: 0,
    Attachment_Wear_Test_Report: 0,
    Attachment_Email_LO: 0,
    Attachment_Email_T2: 0,
  });

  useEffect(() => {
    if (getNameColumn === "Attachment_Name") {
      formik.resetForm();

      setOpenModalAttachment(!openModalAttachment);
      formik.setFieldValue(
        "Attachment_DTR",
        dataOfficicalLR.Attachment_DTR ? dataOfficicalLR.Attachment_DTR : ""
      );
      formik.setFieldValue(
        "Attachment_FTR",
        dataOfficicalLR.Attachment_FTR ? dataOfficicalLR.Attachment_FTR : ""
      );
      formik.setFieldValue(
        "Attachment_FGT",
        dataOfficicalLR.Attachment_FGT ? dataOfficicalLR.Attachment_FGT : ""
      );
      formik.setFieldValue(
        "Attachment_FIT_Test_Report",
        dataOfficicalLR.Attachment_FIT_Test_Report
          ? dataOfficicalLR.Attachment_FIT_Test_Report
          : ""
      );
      formik.setFieldValue(
        "Attachment_Wear_Test_Report",
        dataOfficicalLR.Attachment_Wear_Test_Report
          ? dataOfficicalLR.Attachment_Wear_Test_Report
          : ""
      );
      formik.setFieldValue(
        "Attachment_Email_LO",
        dataOfficicalLR.Attachment_Email_LO
          ? dataOfficicalLR.Attachment_Email_LO
          : ""
      );
      formik.setFieldValue(
        "Attachment_Email_T2",
        dataOfficicalLR.Attachment_Email_T2
          ? dataOfficicalLR.Attachment_Email_T2
          : ""
      );
    }
  }, [getNameColumn, dataOfficicalLR]);

  useEffect(() => {
    if (!openModalAttachment) {
      const updatedKeys: Record<string, number> = {};
      const fileFields = Object.keys(resetKeys);

      fileFields.forEach((field) => {
        formik.setFieldValue(field, null);
        updatedKeys[field] = resetKeys[field] + 1;
      });

      setResetKeys(updatedKeys);
      formik.resetForm();
      setGetNameColumn("");
    }
  }, [openModalAttachment]);

  let object: any = {
    Attachment_DTR: Yup.string().required("Please do not leave it blank!"),
    Attachment_FTR: Yup.string().required("Please do not leave it blank!"),
  };

  if (Object.keys(dataOfficicalLR).length !== 0) {
    const conditionFile =
      dataOfficicalLR.Method_Name.split("@").length === 0
        ? dataOfficicalLR.Method_Name.split("@")
        : dataOfficicalLR.Method_Name.replace(" ", "").split("@");

    if (
      conditionFile.includes("FGT-01") ||
      conditionFile.includes("FGT-04") ||
      conditionFile.includes("FGT-14") ||
      conditionFile.includes("FGT-30A") ||
      conditionFile.includes("FGT-30B")
    ) {
      object = {
        ...object,
        Attachment_FGT: Yup.string().required("Please do not leave it blank!"),
      };
    }

    if (
      conditionFile.includes("FGT-30A") ||
      conditionFile.includes("FGT-30B")
    ) {
      object = {
        ...object,
        Attachment_FIT_Test_Report: Yup.string().required(
          "Please do not leave it blank!"
        ),
      };
    }

    if (dataOfficicalLR.Release_Reject === "To be aligned with LO") {
      object = {
        ...object,
        Attachment_Email_LO: Yup.string().required(
          "Please do not leave it blank!"
        ),
      };
    }
  }

  const validationSchema = Yup.object().shape(object);

  const formik = useFormik({
    initialValues: {
      Attachment_DTR: "",
      Attachment_FTR: "",
      Attachment_FGT: "",
      Attachment_FIT_Test_Report: "",
      Attachment_Wear_Test_Report: "",
      Attachment_Email_LO: "",
      Attachment_Email_T2: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const res =
          await LimitedReleaseApi.addUploadAttachmentOfficialInternalLR({
            ...data,
            ID_Register_Test: dataOfficicalLR.ID_Register_Test,
            Season: dataOfficicalLR.Season,
            Article: dataOfficicalLR.Article,
            Lab_No: dataOfficicalLR.Lab_No,
            Method_Name: dataOfficicalLR.Method_Name,
            tabName: tabName,
          });
        if (res.data.status === 200) {
          Toast.fire({
            icon: "success",
            title: res.data.message,
          });
          setOpenModalAttachment(!openModalAttachment);
          setGetNameColumn("");
          setRefreshKey((oldKey: any) => oldKey + 1);
        } else {
          Toast.fire({
            icon: "error",
            title: res.data.message,
          });
          setRefreshKey((oldKey: any) => oldKey + 1);
        }
      } catch (error) { }
    },
  });

  const handleChangeUploadFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    name: string
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const parts = file.name.split(".");
      const checkFile = parts[parts.length - 1];

      if (["pdf", "jpg", "jpeg", "png"].includes(checkFile)) {
        formik.setFieldValue(name, e.target.files?.[0]);
      } else {
        return Toast.fire({
          icon: "error",
          title: "Please upload a file!",
        });
      }
    }
  };

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalAttachment}
        setOpenModal={setOpenModalAttachment}
        style={{ width: "700px" }}
      >
        <form onSubmit={formik.handleSubmit}>
          <ModalHeader setOpenModal={setOpenModalAttachment}>
            Attachment
          </ModalHeader>
          <ModalBody>
            <div className="flex flex-row items-center gap-2 font-bold text-red-600">
              <div>
                <IoWarning size={23} />
              </div>
              <div>
                Warning: Please ensure that you attach all necessary files with
                the correct information
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 ">
              <div>
                <UploadFile
                  label="DTR"
                  name="Attachment_DTR"
                  onChange={(e) => handleChangeUploadFile(e, "Attachment_DTR")}
                  value={formik.values.Attachment_DTR}
                  nameFile={dataOfficicalLR.Attachment_Name_DTR}
                  helperText={
                    formik.errors.Attachment_DTR &&
                      formik.touched.Attachment_DTR
                      ? formik.errors.Attachment_DTR
                      : null
                  }
                  resetKey={resetKeys.Attachment_DTR}
                  urlFile={urlFile}
                />
              </div>
              <div>
                <UploadFile
                  label="FTR"
                  name="Attachment_FTR"
                  onChange={(e) => handleChangeUploadFile(e, "Attachment_FTR")}
                  value={formik.values.Attachment_FTR}
                  nameFile={dataOfficicalLR.Attachment_Name_FTR}
                  helperText={
                    formik.errors.Attachment_FTR &&
                      formik.touched.Attachment_FTR
                      ? formik.errors.Attachment_FTR
                      : null
                  }
                  resetKey={resetKeys.Attachment_FTR}
                  urlFile={urlFile}
                />
              </div>
              <div>
                <UploadFile
                  label="FGT"
                  name="Attachment_FGT"
                  onChange={(e) => handleChangeUploadFile(e, "Attachment_FGT")}
                  value={formik.values.Attachment_FGT}
                  nameFile={dataOfficicalLR.Attachment_Name_FGT}
                  helperText={
                    formik.errors.Attachment_FGT &&
                      formik.touched.Attachment_FGT
                      ? formik.errors.Attachment_FGT
                      : null
                  }
                  resetKey={resetKeys.Attachment_FGT}
                  urlFile={urlFile}
                />
              </div>
              <div>
                <UploadFile
                  label="FIT Test Report (If any)"
                  name="Attachment_FIT_Test_Report"
                  onChange={(e) =>
                    handleChangeUploadFile(e, "Attachment_FIT_Test_Report")
                  }
                  value={formik.values.Attachment_FIT_Test_Report}
                  nameFile={dataOfficicalLR.Attachment_Name_FIT_Test_Report}
                  helperText={
                    formik.errors.Attachment_FIT_Test_Report &&
                      formik.touched.Attachment_FIT_Test_Report
                      ? formik.errors.Attachment_FIT_Test_Report
                      : null
                  }
                  resetKey={resetKeys.Attachment_FIT_Test_Report}
                  urlFile={urlFile}
                />
              </div>
              <div>
                <UploadFile
                  label="Wear Test Report (If any)"
                  name="Attachment_Wear_Test_Report"
                  onChange={(e) =>
                    handleChangeUploadFile(e, "Attachment_Wear_Test_Report")
                  }
                  value={formik.values.Attachment_Wear_Test_Report}
                  nameFile={dataOfficicalLR.Attachment_Name_Wear_Test_Report}
                  helperText={
                    formik.errors.Attachment_Wear_Test_Report &&
                      formik.touched.Attachment_Wear_Test_Report
                      ? formik.errors.Attachment_Wear_Test_Report
                      : null
                  }
                  resetKey={resetKeys.Attachment_Wear_Test_Report}
                  urlFile={urlFile}
                />
              </div>
              <div>
                <UploadFile
                  label="The alignment E-mail with LO"
                  name="Attachment_Email_LO"
                  onChange={(e) =>
                    handleChangeUploadFile(e, "Attachment_Email_LO")
                  }
                  value={formik.values.Attachment_Email_LO}
                  nameFile={dataOfficicalLR.Attachment_Name_Email_LO}
                  helperText={
                    formik.errors.Attachment_Email_LO &&
                      formik.touched.Attachment_Email_LO
                      ? formik.errors.Attachment_Email_LO
                      : null
                  }
                  resetKey={resetKeys.Attachment_Email_LO}
                  urlFile={urlFile}
                />
              </div>
              <div>
                <UploadFile
                  label="The commitment E-mail from T2"
                  name="Attachment_Email_T2"
                  onChange={(e) =>
                    handleChangeUploadFile(e, "Attachment_Email_T2")
                  }
                  value={formik.values.Attachment_Email_T2}
                  nameFile={dataOfficicalLR.Attachment_Name_Email_T2}
                  helperText={
                    formik.errors.Attachment_Email_T2 &&
                      formik.touched.Attachment_Email_T2
                      ? formik.errors.Attachment_Email_T2
                      : null
                  }
                  resetKey={resetKeys.Attachment_Email_T2}
                  urlFile={urlFile}
                />
              </div>
            </div>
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
              onClick={() => setOpenModalAttachment(!openModalAttachment)}
            />
          </div>
        </form>
      </Modal>
    </>
  );
};

export default Attachment;
