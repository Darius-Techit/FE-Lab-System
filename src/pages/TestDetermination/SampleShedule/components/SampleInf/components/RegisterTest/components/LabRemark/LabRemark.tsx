import { useState, useEffect } from "react";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import { Toast } from "../../../../../../../../../utils/helper/Toasts";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import Button from "../../../../../../../../../components/common/Button";

import * as Yup from "yup";
import { useFormik } from "formik";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import TextArea from "../../../../../../../../../components/common/TextArea";

type Props = {
  registerTestData: IRegisterTest;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

const LabRemark = ({
  registerTestData,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  const [openModalLabRemark, setOpenModalLabRemark] = useState<boolean>(false);

  const validationSchema = Yup.object().shape({
    Lab_Remark: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Lab_Remark: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response = await RegisterTestApi.RemarkTestingByLab({
          ID_Register_Test: registerTestData.ID_Register_Test,
          Lab_No: registerTestData.Lab_No,
          Lab_Remark: data.Lab_Remark,
        });

        if (response.data.status === 200) {
          setRefreshKey((oldKey: any) => oldKey + 1);
          setOpenModalLabRemark(!openModalLabRemark);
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
      // console.log(data);
    },
  });

  useEffect(() => {
    if (getNameColumn === "Lab_Remark") {
      formik.resetForm();
      setOpenModalLabRemark(!openModalLabRemark);
    }
  }, [getNameColumn, registerTestData]);

  useEffect(() => {
    if (!openModalLabRemark) {
      setGetNameColumn("");
    }
  }, [openModalLabRemark]);
  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalLabRemark}
        setOpenModal={setOpenModalLabRemark}
        style={{ width: "300px" }}
      >
        <form
          className="relative grid grid-cols-1 gap-3"
          onSubmit={formik.handleSubmit}
        >
          <ModalHeader setOpenModal={setOpenModalLabRemark}>
            Lab Remark
          </ModalHeader>
          <ModalBody>
            <TextArea
              label="Remark"
              name="Lab_Remark"
              rows={2}
              value={formik.values.Lab_Remark}
              onChange={formik.handleChange}
              classNameLabel={"!text-[12px]"}
              helperText={
                formik.errors.Lab_Remark && formik.touched.Lab_Remark
                  ? formik.errors.Lab_Remark
                  : null
              }
            />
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
              onClick={() => setOpenModalLabRemark(false)}
              className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-[10px] px-3 py-2.5 text-center me-2 mb-2"
            />
          </div>
        </form>
      </Modal>
    </>
  );
};

export default LabRemark;
