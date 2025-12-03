import * as Yup from "yup";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { Toast } from "../../../utils/helper/Toasts";
import { TesterDistributionFormProps } from "../../../utils/props/TesterDistribution";
import Modal from "../../Modal/Modal";
import ModalHeader from "../../Modal/ModalHeader";
import MachineTypeApi from "../../../api/MachineType/MachineType";
import ModalBody from "../../Modal/ModalBody";
import AsyncSelect from "../../common/AsyncSelect";
import ModalFooter from "../../Modal/ModalFooter";

const TesterDistributionForm = ({
  modal,
  setModal,
  data,
  setRefreshKey,
}: TesterDistributionFormProps) => {
  const [optionsTester, setOptionsTester] = useState([]);
  const [searchTester, setSearchTester] = useState("");

  // OPTIONS TESTER
  const fetchOptionsTester = async (inputValue: string) => {
    if (!inputValue) return;

    try {
      const response = await MachineTypeApi.getTester(inputValue);
      const data = response.data.data.map((item: any) => ({
        value: item.USERID,
        label: item.USERNAME,
      }));

      setOptionsTester(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    const debounceFetch = setTimeout(() => {
      fetchOptionsTester(searchTester);
    }, 500);

    return () => clearTimeout(debounceFetch);
  }, [searchTester]);
  // OPTIONS TESTER

  const validationSchema = Yup.object().shape({
    Tester: Yup.object().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Tester: {
        label: "",
        value: "",
      },
    },
    validationSchema,
    onSubmit: async (dataTester: {
      Tester: { value: string; label: string };
    }) => {
      try {
        const response = await MachineTypeApi.updateMachineTypeByTester({
          ...data,
          ID_Tester: dataTester.Tester.value,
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
    fetchOptionsTester(data.ID_Tester);
    formik.setFieldValue("Tester", {
      label: data.ID_Tester + "-" + data.User_Name,
      value: data.ID_Tester,
    });
  }, [modal]);

  return (
    <Modal
      alignModel="center"
      openModal={modal}
      setOpenModal={setModal}
      style={{ width: "300px" }}
    >
      <form onSubmit={formik.handleSubmit}>
        <ModalHeader setOpenModal={setModal}>Tester</ModalHeader>
        <ModalBody>
          <AsyncSelect
            label="Tester"
            name="Tester"
            options={optionsTester}
            searchValue={setSearchTester}
            value={formik.values.Tester}
            onChange={formik.handleChange}
            helperText={
              formik.errors.Tester && formik.touched.Tester
                ? formik.errors.Tester
                : null
            }
          />
        </ModalBody>
        <ModalFooter setOpenModal={setModal} />
      </form>
    </Modal>
  );
};

export default TesterDistributionForm;
