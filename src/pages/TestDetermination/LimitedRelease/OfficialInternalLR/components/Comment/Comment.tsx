import { useEffect, useState } from "react";
import {
  ILimitedReleaseOfficialLR,
} from "../../../../../../interface/OfficialLR";
import Button from "../../../../../../components/common/Button";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import * as Yup from "yup";
import { useFormik } from "formik";
import { IoWarning } from "react-icons/io5";

import { Toast } from "../../../../../../utils/helper/Toasts";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
import TextArea from "../../../../../../components/common/TextArea";

type Props = {
  dataOfficicalLR: ILimitedReleaseOfficialLR;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  tabName: string;
};

const Comment = ({
  dataOfficicalLR,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
  tabName,
}: Props) => {
  const [openModalComment, setOpenModalComment] = useState<boolean>(false);

  const validationSchema = Yup.object().shape({
    Comment: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Comment: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response =
          await LimitedReleaseApi.addUploadCommentOfficialInternalLR({
            ...data,
            ID_Register_Test: dataOfficicalLR.ID_Register_Test,
            Season: dataOfficicalLR.Season,
            Article: dataOfficicalLR.Article,
            Lab_No: dataOfficicalLR.Lab_No,
            tabName: tabName,
          });
        if (response.data.status === 200) {
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
          setOpenModalComment(!openModalComment);
          setGetNameColumn("");
          setRefreshKey((oldKey: any) => oldKey + 1);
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
    if (getNameColumn === "Comment") {
      formik.resetForm();

      setOpenModalComment(!openModalComment);
      formik.setFieldValue(
        "Comment",
        dataOfficicalLR.Comment ? dataOfficicalLR.Comment : ""
      );
    }
  }, [getNameColumn, dataOfficicalLR]);

  useEffect(() => {
    if (!openModalComment) {
      setGetNameColumn("");
    }
  }, [openModalComment]);

  return (
    <Modal
      alignModel="center"
      openModal={openModalComment}
      setOpenModal={setOpenModalComment}
      style={{ width: "500px" }}
      classNameWidth=""
    >
      <ModalHeader setOpenModal={setOpenModalComment}>Comment</ModalHeader>
      <form onSubmit={formik.handleSubmit}>
        <ModalBody>
          <TextArea
            label="Comment"
            name="Comment"
            rows={2}
            value={formik.values.Comment}
            onChange={formik.handleChange}
            helperText={
              formik.errors.Comment && formik.touched.Comment
                ? formik.errors.Comment
                : null
            }
          />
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
            onClick={() => setOpenModalComment(false)}
          />
        </div>
      </form>
    </Modal>
  );
};

export default Comment;
