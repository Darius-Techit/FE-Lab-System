import * as Yup from "yup";
import { useFormik } from "formik";

// import {
//   FormTypeData,
//   IRegisterTest,
//   StageData,
// } from "../../../../../../interface/RegisterTest";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";
import ModalFooter from "../../../../../../components/Modal/ModalFooter";
import Input from "../../../../../../components/common/Input";
import Select from "../../../../../../components/common/Select";
import cuid from "cuid";
import { useEffect, useState } from "react";
import { Toast } from "../../../../../../utils/helper/Toasts";
import useDebouncedCallback from "../../../../../../hook/useDebouncedCallback";
import { TestingType } from "../../../../../../interface/Material";
import MaterialScheduleApi from "../../../../../../api/Material/MaterialSchedule";

type Props = {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  checkFunction: string | null;
};

const Form = ({ openModal, setOpenModal, checkFunction }: Props) => {
  const validationSchema = Yup.object().shape({
    Material_ID: Yup.string().required("Please enter Material ID!"),
    TestingType: Yup.string().required("Please enter form TestingType!"),
  });

  const formik = useFormik({
    initialValues: {
      Material_ID: checkFunction === "edit" ? "" : "",
      Material_Name: checkFunction === "edit" ? "" : "",
      CP_Material_ID: checkFunction === "edit" ? "" : "",
      Material_Color: checkFunction === "edit" ? "" : "",
      Supplier: checkFunction === "edit" ? "" : "",
      Date_Delivery: new Date().toISOString().slice(0, 10),
      TestingType: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      console.log(data);
    },
  });

  const onChangeMatID = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    formik.setFieldValue("Material_ID", value);
    debounceLog(value);
  };

  const debounceLog = useDebouncedCallback(async (value: string) => {
    try {
      const response = await MaterialScheduleApi.getInfMaterialID(value);
      // console.log(response.data.data);
      if (response.data.status === 200) {
        formik.setFieldValue("Material_Name", response.data.data.MatName);
        formik.setFieldValue("CP_Material_ID", response.data.data.CPMatID);
        formik.setFieldValue("Supplier", response.data.data.Supplier);
        formik.setFieldValue("Material_Color", response.data.data.ColorName);
      }
    } catch (error: any) {
      console.log(error);
    }
  }, 1000);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModal}
        setOpenModal={setOpenModal}
        style={{ width: "800px" }}
      >
        <form onSubmit={formik.handleSubmit}>
          <ModalHeader setOpenModal={setOpenModal}>
            {checkFunction === "edit"
              ? "Edit Material Schedule"
              : "Add Material Schedule"}
          </ModalHeader>
          <ModalBody>
            <div className="grid grid-cols-2 gap-2 !-mt-2">
              <div>
                <Input
                  label={"Material ID"}
                  type="text"
                  name="Material_ID"
                  value={formik.values.Material_ID}
                  onChange={(e: any) => onChangeMatID(e)}
                  helperText={
                    formik.errors.Material_ID && formik.touched.Material_ID
                      ? formik.errors.Material_ID
                      : null
                  }
                />
              </div>
              <div>
                <Input
                  type="text"
                  label={"Material Name"}
                  name="Material_Name"
                  value={formik.values.Material_Name}
                  readonly
                />
              </div>
              <div>
                <Input
                  type="text"
                  label={"CP Material ID"}
                  name="CP_Material_ID"
                  value={formik.values.CP_Material_ID}
                  readonly
                />
              </div>
              <div>
                <Input
                  type="text"
                  label={"Material Color"}
                  name="Material_Color"
                  value={formik.values.Material_Color}
                  readonly
                />
              </div>
              <div>
                <Input
                  type="text"
                  label={"Supplier"}
                  name="Supplier"
                  value={formik.values.Supplier}
                  readonly
                />
              </div>
              <div>
                <Input
                  label={"Date Delivery"}
                  type="date"
                  name="Date_Delivery"
                  value={formik.values.Date_Delivery}
                  onChange={formik.handleChange}
                />
              </div>
              <div>
                <Select
                  label={"Testing Type"}
                  name="TestingType"
                  options={TestingType}
                  classNameLabel="mb-3"
                  value={formik.values.TestingType}
                  onChange={formik.handleChange}
                  helperText={
                    formik.errors.TestingType && formik.touched.TestingType
                      ? formik.errors.TestingType
                      : null
                  }
                />
              </div>
            </div>
          </ModalBody>
          <ModalFooter setOpenModal={setOpenModal} />
        </form>
      </Modal>
    </>
  );
};

export default Form;
