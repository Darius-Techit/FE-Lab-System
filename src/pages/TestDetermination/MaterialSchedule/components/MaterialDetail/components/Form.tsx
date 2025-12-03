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

type Props = {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  checkFunction: string | null;
};

const Form = ({ openModal, setOpenModal, checkFunction }: Props) => {
  //   const [testTypeData, setTestTypeData] = useState([]);

  const validationSchema = Yup.object().shape({
    // Stage: Yup.string().required("Please enter stage!"),
    // Form_Type: Yup.string().required("Please enter form type!"),
    // ID_Test_Type: Yup.string().required("Please enter test type!"),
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
    // try {
    //   const response = await UserApi.getInfoUserName({ userid: value });
    //   if (response.data.status === 200) {
    //     formik.setFieldValue("Name", response.data.data);
    //   }
    // } catch (error: any) {
    //   console.log(error);
    // }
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
              ? "Edit Register Test"
              : "Add Register Test"}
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
                />
              </div>
              <div>
                <Input
                  type="text"
                  label={"Material Name"}
                  name="Material_Name"
                  value={formik.values.Material_ID}
                  readonly
                />
              </div>
              <div>
                <Input
                  type="text"
                  label={"CP Material ID"}
                  name="CP_Material_ID"
                  value={formik.values.Material_ID}
                  readonly
                />
              </div>
              <div>
                <Input
                  type="text"
                  label={"Material Color"}
                  name="Material_Color"
                  value={formik.values.Material_ID}
                  readonly
                />
              </div>
              <div>
                <Input
                  type="text"
                  label={"Supplier"}
                  name="Supplier"
                  value={formik.values.Material_ID}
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
