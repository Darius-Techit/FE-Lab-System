import { useEffect, useState } from "react";
import { ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";
import * as Yup from "yup";
import { useFormik } from "formik";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import Input from "../../../../../../components/common/Input";
import Button from "../../../../../../components/common/Button";
import { Toast } from "../../../../../../utils/helper/Toasts";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";

type Props = {
  dataOfficicalLR: ILimitedReleaseOfficialLR;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  tabName: string;
};
const TicketID = ({
  dataOfficicalLR,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
  tabName
}: Props) => {
  const [openModalTicketID, setOpenModalTicketID] = useState<boolean>(false);
  useEffect(() => {
    if (getNameColumn === "Ticket_ID") {
      formik.resetForm();

      setOpenModalTicketID(!openModalTicketID);
      formik.setFieldValue(
        "Ticket_ID",
        dataOfficicalLR.Ticket_ID ? dataOfficicalLR.Ticket_ID : ""
      );
    }
  }, [getNameColumn, dataOfficicalLR]);

  useEffect(() => {
    if (!openModalTicketID) {
      setGetNameColumn("");
    }
  }, [openModalTicketID]);

  const validationSchema = Yup.object().shape({
    Ticket_ID: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Ticket_ID: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response =
          await LimitedReleaseApi.addUploadTicketIDOfficialInternalLR({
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
        <ModalHeader setOpenModal={setOpenModalTicketID}>Ticket ID</ModalHeader>
        <form onSubmit={formik.handleSubmit}>
          <ModalBody>
            <Input
              label="Ticket ID"
              name="Ticket_ID"
              type="input"
              value={formik.values.Ticket_ID}
              onChange={formik.handleChange}
              helperText={
                formik.errors.Ticket_ID && formik.touched.Ticket_ID
                  ? formik.errors.Ticket_ID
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

export default TicketID;
