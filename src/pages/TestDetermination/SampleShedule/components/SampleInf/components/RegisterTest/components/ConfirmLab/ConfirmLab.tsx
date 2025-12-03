import { useEffect, useState } from "react";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import { ISampleInf } from "../../../../../../../../../interface/SampleShedule";
import { Toast } from "../../../../../../../../../utils/helper/Toasts";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import Button from "../../../../../../../../../components/common/Button";
import * as Yup from "yup";
import { useFormik } from "formik";
import Select from "../../../../../../../../../components/common/Select";
import TextArea from "../../../../../../../../../components/common/TextArea";

type Props = {
  name: any;
  setName?: any;
  clicked: any;
  setClicked?: any;
  points: any;
  data: ISampleInf;
  getChooseRow: IRegisterTest;
  setRefreshKey: (item: any) => void;
};
const ListConfirmReturnLab = [
  { value: "", name: "" },
  { value: "Confirm", name: "Confirm" },
  { value: "Return", name: "Return" },
  { value: "UnConfirm", name: "UnConfirm" },
];

// const ListConfirmReturnLab_RT = [
//   { value: "", name: "" },
//   { value: "Confirm", name: "Confirm" },
//   { value: "UnConfirm", name: "UnConfirm" },
// ];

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

const ConfirmLab = ({ name, setName, getChooseRow, setRefreshKey }: Props) => {
  const [block, setBlock] = useState(false);

  const validationSchema = Yup.object().shape({
    Lab_Confirm: Yup.string().required("Please do not leave it blank!"),

    Lab_Comment: Yup.string().when("Lab_Confirm", {
      is: (val: string) => val === "Return",
      then: (schema: Yup.StringSchema) =>
        schema.required("Please do not leave it blank!"),
      otherwise: (schema: Yup.StringSchema) => schema.notRequired(),
    }),

    Lab_Remark: Yup.string().when(["Lab_Confirm", "Lab_Comment"], {
      is: (Lab_Confirm: string, Lab_Comment: string) =>
        Lab_Confirm === "Return" && Lab_Comment === "Other",
      then: (schema: Yup.StringSchema) =>
        schema.required("Please do not leave it blank!"),
      otherwise: (schema: Yup.StringSchema) => schema.notRequired(),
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
      if (data.Lab_Confirm !== "UnConfirm") {
        try {
          const response = await RegisterTestApi.confirmLabRegisterTest({
            ID_Register_Test: getChooseRow.ID_Register_Test,
            Delivery_Status:
              data.Lab_Confirm === "Confirm"
                ? "Waiting for delivery"
                : "Return",
            Season: getChooseRow.Season,
            Article: getChooseRow.Article,
            Lab_No: getChooseRow.Lab_No,
            Comment: data.Lab_Comment,
            Lab_Remark: data.Lab_Remark,
          });
          if (response.data.status === 200) {
            setRefreshKey((oldKey: any) => oldKey + 1);
            setBlock(!block);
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
      } else {
        try {
          const response = await RegisterTestApi.unconfirmLabRegisterTest({
            ID_Register_Test: getChooseRow.ID_Register_Test,
            Season: getChooseRow.Season,
            Article: getChooseRow.Article,
            Lab_No: getChooseRow.Lab_No,
          });

          if (response.data.status === 200) {
            setRefreshKey((oldKey: any) => oldKey + 1);
            setBlock(!block);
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
      }
    },
  });

  const checkBlockLabConfirm = async () => {
    try {
      const response = await RegisterTestApi.checkBlockLabConfirm(getChooseRow);

      if (response.data.status === 200) {
        if (response.data.data["Confirm_Lab"] === true) {
          setName("");
        } else {
          setBlock(true);
        }
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (name === "Lab_Confirm") {
      checkBlockLabConfirm();
      formik.resetForm();
      formik.setFieldValue("Lab_Confirm", "");
      formik.setFieldValue("Lab_Comment", "");
    }
  }, [name]);

  useEffect(() => {
    formik.setFieldValue("Lab_Comment", "");
    formik.setFieldValue("Lab_Remark", "");
  }, [formik.values.Lab_Confirm]);

  useEffect(() => {
    if (!block) {
      setName("");
    }
  }, [block]);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={block}
        setOpenModal={setBlock}
        style={{ width: "300px" }}
      >
        <ModalHeader setOpenModal={setBlock}>Lab Confirm</ModalHeader>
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

            {formik.values.Lab_Confirm === "Confirm" && (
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
              onClick={() => setBlock(!block)}
            />
          </div>
        </form>
      </Modal>
    </>
  );
};

export default ConfirmLab;
