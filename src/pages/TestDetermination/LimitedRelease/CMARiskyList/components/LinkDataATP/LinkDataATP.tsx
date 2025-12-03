import { useEffect, useState } from "react";
import Modal from "../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import ModalFooter from "../../../../../../components/Modal/ModalFooter";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import { ILimitedReleaseCMARiskyList } from "../../../../../../interface/CMARiskyList";
import * as Yup from "yup";
import { useFormik } from "formik";
import TextArea from "../../../../../../components/common/TextArea";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
import { Toast } from "../../../../../../utils/helper/Toasts";

type Props = {
  dataCMARiskyList: ILimitedReleaseCMARiskyList;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};
const LinkDataATP = ({ dataCMARiskyList, getNameColumn, setGetNameColumn, setRefreshKey }: Props) => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  const validationSchema = Yup.object().shape({
    Link_aTP: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Link_aTP: ""
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response =
          await LimitedReleaseApi.addUpdateLinkATPCMARiskyList({
            ...data,
            ID_Register_Test: dataCMARiskyList.ID_Register_Test,
            Season: dataCMARiskyList.Season,
            Article: dataCMARiskyList.Article,
            Lab_No: dataCMARiskyList.Lab_No,
          });

        if (response.data.status === 200) {
          setRefreshKey((oldKey: any) => oldKey + 1);
          setOpenModal(false);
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
    if (getNameColumn === "Link_aTP") {
      formik.resetForm();
      setGetNameColumn("");
      setOpenModal(true);
    }
  }, [getNameColumn, dataCMARiskyList]);

  useEffect(() => {
    if (!openModal) {
      setGetNameColumn("");
    }
  }, [openModal]);
  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={{ width: "400px" }}
      >
        <form onSubmit={formik.handleSubmit}>
          <ModalHeader setOpenModal={setOpenModal}>Link To Test Data In aTP</ModalHeader>
          <ModalBody>
            <TextArea
              label="Link_aTP"
              name="Link_aTP"
              classNameLabel={"mb-2 tracking-wide"}
              rows={2}
              value={formik.values.Link_aTP}
              onChange={formik.handleChange}
            />
          </ModalBody>
          <ModalFooter setOpenModal={setOpenModal} />
        </form>
      </Modal>
    </>
  )
}

export default LinkDataATP
