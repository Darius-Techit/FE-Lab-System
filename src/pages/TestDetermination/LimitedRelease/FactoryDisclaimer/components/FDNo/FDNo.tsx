import { useEffect, useState } from "react";
import Button from "../../../../../../components/common/Button";
import Input from "../../../../../../components/common/Input";
import Modal from "../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import * as Yup from "yup";
import { useFormik } from "formik";
import { Toast } from "../../../../../../utils/helper/Toasts";
import { ILimitedReleaseFactoryDisclaimer } from "../../../../../../interface/FactoryDisclaimer";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";

type Props = {
  dataFactoryDisclaimer: ILimitedReleaseFactoryDisclaimer;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

const FDNo = ({
  dataFactoryDisclaimer,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  const [openModalTicketID, setOpenModalTicketID] = useState<boolean>(false);
  useEffect(() => {
    if (getNameColumn === "FD_No") {
      formik.resetForm();

      setOpenModalTicketID(!openModalTicketID);
      formik.setFieldValue(
        "FD_No",
        dataFactoryDisclaimer.FD_No ? dataFactoryDisclaimer.FD_No : ""
      );
    }
  }, [getNameColumn, dataFactoryDisclaimer]);

  useEffect(() => {
    if (!openModalTicketID) {
      setGetNameColumn("");
    }
  }, [openModalTicketID]);

  const validationSchema = Yup.object().shape({
    FD_No: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      FD_No: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response = await LimitedReleaseApi.addUpdateFDNoFactoryDisclaimer(
          {
            ...data,
            ID_Register_Test: dataFactoryDisclaimer.ID_Register_Test,
            Season: dataFactoryDisclaimer.Season,
            Article: dataFactoryDisclaimer.Article,
            Lab_No: dataFactoryDisclaimer.Lab_No,
          }
        );
        if (response.data.status === 200) {
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
          setOpenModalTicketID(!openModalTicketID);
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
  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalTicketID}
        setOpenModal={setOpenModalTicketID}
        style={{ width: "300px" }}
      >
        <ModalHeader setOpenModal={setOpenModalTicketID}>FD No</ModalHeader>
        <form onSubmit={formik.handleSubmit}>
          <ModalBody>
            <Input
              label="FD No"
              name="FD_No"
              type="input"
              value={formik.values.FD_No}
              onChange={formik.handleChange}
              helperText={
                formik.errors.FD_No && formik.touched.FD_No
                  ? formik.errors.FD_No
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
              onClick={() => setOpenModalTicketID(!openModalTicketID)}
            />
          </div>
        </form>
      </Modal>
    </>
  );
};

export default FDNo;
