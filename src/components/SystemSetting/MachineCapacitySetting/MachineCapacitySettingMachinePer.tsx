import * as Yup from "yup";
import { useFormik } from "formik";
import { MachineCapacitySettingMachinePerProps } from "../../../utils/props/MachineCapacitySetting";
import Modal from "../../Modal/Modal";
import MachineTypeApi from "../../../api/MachineType/MachineType";
import { Toast } from "../../../utils/helper/Toasts";
import ModalHeader from "../../Modal/ModalHeader";
import ModalBody from "../../Modal/ModalBody";
import Input from "../../common/Input";
import ModalFooter from "../../Modal/ModalFooter";
import { useEffect } from "react";

const MachineCapacitySettingMachinePer = ({
  modal,
  setModal,
  data,
  setRefreshKey,
}: MachineCapacitySettingMachinePerProps) => {
  const validationSchema = Yup.object().shape({
    Machine_Per: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Machine_Per: "",
    },
    validationSchema,
    onSubmit: async (dataMachinePer) => {
      try {
        const response = await MachineTypeApi.updateMachineCapacityMachinePer({
          ...dataMachinePer,
          ID: data.ID,
        });
        if (response.status === 201) {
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
      "Machine_Per",
      data.Machine_Per ? data.Machine_Per : ""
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
        <ModalHeader setOpenModal={setModal}>Machine Per</ModalHeader>
        <ModalBody>
          <Input
            label={"Machine Per"}
            type="text"
            name="Machine_Per"
            value={formik.values.Machine_Per}
            onChange={formik.handleChange}
            helperText={
              formik.errors.Machine_Per && formik.touched.Machine_Per
                ? formik.errors.Machine_Per
                : null
            }
          />
        </ModalBody>
        <ModalFooter setOpenModal={setModal} />
      </form>
    </Modal>
  );
};

export default MachineCapacitySettingMachinePer;
