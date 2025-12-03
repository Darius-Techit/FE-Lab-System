import { useEffect, useState } from "react";
import { IRegisterTestArticleList } from "../../../../../../../../../../../interface/RegisterTest";
import RegisterTestApi from "../../../../../../../../../../../api/RegisterTest/RegisterTest";
import { Toast } from "../../../../../../../../../../../utils/helper/Toasts";
import Modal from "../../../../../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../../../../../components/Modal/ModalBody";
import Button from "../../../../../../../../../../../components/common/Button";
import * as Yup from "yup";
import { useFormik } from "formik";
import Select from "../../../../../../../../../../../components/common/Select";
import TextArea from "../../../../../../../../../../../components/common/TextArea";

type Props = {
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  getChooseRow: IRegisterTestArticleList;
};

const ListConfirmReturnLab = [
  { value: "", name: "" },
  { value: "Confirm", name: "Confirm" },
  { value: "Return", name: "Return" },
];

const ListLabComment = [
  { value: "", name: "" },
  { value: "Delivery quantity mismatch", name: "Delivery quantity mismatch" },
  {
    value: "Article information mismatch",
    name: "Article information mismatch",
  },
  { value: "Size information mismatch", name: "Size information mismatch" },
  {
    value: "Wrong FGT-75 Slippery Test result sharing",
    name: "Wrong FGT-75 Slippery Test result sharing",
  },
  { value: "Wrong Main Article setting", name: "Wrong Main Article setting" },
  { value: "Other", name: "Other" },
];

const ConfirmLabArticleList = ({
  getNameColumn,
  setGetNameColumn,
  getChooseRow,
  setRefreshKey,
}: Props) => {
  const [openModalConfirmReturnLab, setOpenModalConfirmReturnLab] =
    useState<boolean>(false);

  useEffect(() => {
    if (getNameColumn === "Lab_Confirm") {
      formik.resetForm();
      setOpenModalConfirmReturnLab(!openModalConfirmReturnLab);
      formik.setFieldValue("Lab_Confirm", "");
      formik.setFieldValue("Lab_Comment", "");
    }
  }, [getNameColumn]);

  const validationSchema = Yup.object().shape({
    Lab_Confirm: Yup.string().required("Please do not leave it blank!"),
    Lab_Comment: Yup.string().when("Lab_Confirm", {
      is: "Return",
      then: (schema) => schema.required("Please do not leave it blank!"),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  const formik = useFormik({
    initialValues: {
      Lab_Confirm: "",
      Lab_Comment: "",
      Lab_Remark: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response = await RegisterTestApi.confirmLabRegisterTest({
          ID_Register_Test: getChooseRow.ID_Register_Test,
          Delivery_Status:
            data.Lab_Confirm === "Confirm" ? "Waiting for delivery" : "Return",
          Season: getChooseRow.Season,
          Article: getChooseRow.Article,
          Lab_No: getChooseRow.Lab_No,
          Comment: data.Lab_Comment,
          Lab_Remark: data.Lab_Remark,
        });

        if (response.data.status === 200) {
          setRefreshKey((oldKey: any) => oldKey + 1);
          setOpenModalConfirmReturnLab(!openModalConfirmReturnLab);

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
    },
  });

  useEffect(() => {
    if (!openModalConfirmReturnLab) {
      setGetNameColumn("");
    }
  }, [openModalConfirmReturnLab]);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalConfirmReturnLab}
        setOpenModal={setOpenModalConfirmReturnLab}
        style={{ width: "300px" }}
      >
        <ModalHeader setOpenModal={setOpenModalConfirmReturnLab}>
          Lab Confirm
        </ModalHeader>
        <form onSubmit={formik.handleSubmit}>
          <ModalBody>
            <Select
              label={"Lab Confirm"}
              name="Lab_Confirm"
              options={ListConfirmReturnLab}
              value={formik.values.Lab_Confirm}
              onChange={formik.handleChange}
              helperText={
                formik.errors.Lab_Confirm && formik.touched.Lab_Confirm
                  ? formik.errors.Lab_Confirm
                  : null
              }
            />
            {formik.values.Lab_Confirm === "Return" && (
              <Select
                label={"Lab Comment"}
                name="Lab_Comment"
                options={ListLabComment}
                value={formik.values.Lab_Comment}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Lab_Comment && formik.touched.Lab_Comment
                    ? formik.errors.Lab_Comment
                    : null
                }
              />
            )}
            {formik.values.Lab_Comment === "Other" && (
              <TextArea
                label="Lab Comment"
                name="Lab_Remark"
                rows={2}
                value={formik.values.Lab_Remark}
                onChange={formik.handleChange}
                classNameLabel={" !text-[12px]"}
                helperText={
                  formik.errors.Lab_Remark && formik.touched.Lab_Remark
                    ? formik.errors.Lab_Remark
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
              onClick={() =>
                setOpenModalConfirmReturnLab(!openModalConfirmReturnLab)
              }
            />
          </div>
        </form>
      </Modal>
    </>
  );
};

export default ConfirmLabArticleList;
