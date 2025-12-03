import * as Yup from "yup";
import { useFormik } from "formik";

import { MachineCapacitySettingCircleTimeProps } from "../../../utils/props/MachineCapacitySetting";
import Modal from "../../Modal/Modal";
import MachineTypeApi from "../../../api/MachineType/MachineType";
import { Toast } from "../../../utils/helper/Toasts";
import ModalHeader from "../../Modal/ModalHeader";
import ModalBody from "../../Modal/ModalBody";
import Input from "../../common/Input";
import ModalFooter from "../../Modal/ModalFooter";
import { useEffect } from "react";

const MachineCapacitySettingCircleTime = ({
  modal,
  setModal,
  data,
  setRefreshKey,
}: MachineCapacitySettingCircleTimeProps) => {
  const validationSchema = Yup.object().shape({
    Circle_Time: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Circle_Time: "",
    },
    validationSchema,
    onSubmit: async (dataCircleTime) => {
      const response = await MachineTypeApi.updateMachineCapacityCircleTime({
        ...dataCircleTime,
        ID: data.ID,
      });
      if (response.data.status === 200) {
        Toast.fire({
          icon: "success",
          title: response.data.message,
        });
        setModal(!modal);
        setRefreshKey((oldKey: any) => oldKey + 1);
      } else {
        Toast.fire({
          icon: "error",
          title: response.data.message,
        });
      }
      try {
      } catch (error: any) {
        Toast.fire({
          icon: "error",
          title: error.response.data.message,
        });
      }
    },
  });

  useEffect(() => {
    formik.setFieldValue(
      "Circle_Time",
      data.Circle_Time ? data.Circle_Time : ""
    );
  }, [modal]);

  return (
    <Modal
      alignModel="center"
      openModal={modal}
      setOpenModal={setModal}
      style={{ width: "300px" }}
    >
      <form onSubmit={formik.handleSubmit}>
        <ModalHeader setOpenModal={setModal}>Circle Time</ModalHeader>
        <ModalBody>
          <Input
            label={"Circle Time"}
            type="text"
            name="Circle_Time"
            value={formik.values.Circle_Time}
            onChange={formik.handleChange}
            helperText={
              formik.errors.Circle_Time && formik.touched.Circle_Time
                ? formik.errors.Circle_Time
                : null
            }
          />
        </ModalBody>
        <ModalFooter setOpenModal={setModal} />
      </form>
    </Modal>
  );
};

export default MachineCapacitySettingCircleTime;
