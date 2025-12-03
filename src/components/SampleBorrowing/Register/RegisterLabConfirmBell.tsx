import * as Yup from "yup";
import { useFormik } from "formik";
import { useState } from "react";
import {
  REGISTER_LAB_CONFIRM_BELL_ACTIVE_SORT,
  REGISTER_LAB_CONFIRM_BELL_CONFIRM_LAB,
  REGISTER_LAB_CONFIRM_BELL_TABLE,
} from "../../../utils/contanst/SampleBorrowing";
import { RegisterLabConfirmBellProps } from "../../../utils/props/SampleBorrowing";
import Modal from "../../Modal/Modal";
import ModalBody from "../../Modal/ModalBody";
import ModalHeader from "../../Modal/ModalHeader";
import RegisterLabConfirmBellTable from "./RegisterLabConfirmBell/RegisterLabConfirmBellTable";
import RegisterLabConfirmBellSearch from "./RegisterLabConfirmBell/RegisterLabConfirmBellSearch";
import { IRegisterLabConfirmBell } from "../../../utils/interface/SampleBorrowing";
import React from "react";
import ModalFooter from "../../Modal/ModalFooter";
import Select from "../../common/Select";
import SampleBorrowingApi from "../../../api/SampleBorrowing/SampleBorrowing";
import { Toast } from "../../../utils/helper/Toasts";

const RegisterLabConfirmBell = ({
  modal,
  setModal,
  filterRegister,
}: RegisterLabConfirmBellProps) => {
  const [registerLabConfirmBellList, setRegisterLabConfirmBellList] = useState<
    IRegisterLabConfirmBell[]
  >([]);
  const [activeSort, setActiveSort] = useState(
    REGISTER_LAB_CONFIRM_BELL_ACTIVE_SORT
  );
  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [getChooseRow, setGetChooseRow] = useState<
    IRegisterLabConfirmBell | any
  >({});
  const [modalRegisterLabConfirmBell, setModalRegisterLabConfirmBell] =
    useState<boolean>(false);

  // LAB CONFIRM
  const validationSchema = Yup.object().shape({
    Lab_Status: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Lab_Status: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response = await SampleBorrowingApi.confirmRegisterLabConfirmBell(
          {
            ...data,
            ID: getChooseRow.ID,
          }
        );

        if (response.status === 201) {
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
          setRefreshKey((oldKey: any) => oldKey + 1);
          setModalRegisterLabConfirmBell(!modalRegisterLabConfirmBell);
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
  // LAB CONFIRM

  return (
    <React.Fragment>
      <Modal
        classNameWidth="w-[810px]"
        alignModel="center"
        openModal={modal}
        setOpenModal={setModal}
      >
        <ModalHeader setOpenModal={setModal}>Request List</ModalHeader>
        <ModalBody>
          <RegisterLabConfirmBellSearch
            page={page}
            setPage={setPage}
            setIsLoading={setIsLoading}
            activeSort={activeSort}
            setRegisterLabConfirmBellList={setRegisterLabConfirmBellList}
            refreshKey={refreshKey}
            filterRegister={filterRegister}
            modal={modal}
          />
          <RegisterLabConfirmBellTable
            header={REGISTER_LAB_CONFIRM_BELL_TABLE}
            activeSort={activeSort}
            setActiveSort={setActiveSort}
            page={page}
            setPage={setPage as any}
            data={registerLabConfirmBellList}
            isLoading={isLoading}
            setGetChooseRow={setGetChooseRow}
            setModal={setModalRegisterLabConfirmBell}
          />
        </ModalBody>
      </Modal>

      {/* CONFIRM OR RETURN */}
      {modalRegisterLabConfirmBell && (
        <Modal
          alignModel="center"
          classNameWidth="w-[350px]"
          openModal={modalRegisterLabConfirmBell}
          setOpenModal={setModalRegisterLabConfirmBell}
        >
          <form onSubmit={formik.handleSubmit}>
            <ModalHeader setOpenModal={setModalRegisterLabConfirmBell}>
              Lab Confirm
            </ModalHeader>
            <ModalBody>
              <Select
                label={"Lab Confirm"}
                name="Lab_Status"
                options={REGISTER_LAB_CONFIRM_BELL_CONFIRM_LAB}
                classNameLabel="mb-3"
                value={formik.values.Lab_Status}
                onChange={formik.handleChange}
                helperText={
                  formik.errors.Lab_Status && formik.touched.Lab_Status
                    ? formik.errors.Lab_Status
                    : null
                }
              />
            </ModalBody>
            <ModalFooter setOpenModal={setModalRegisterLabConfirmBell} />
          </form>
        </Modal>
      )}
      {/* CONFIRM OR RETURN */}
    </React.Fragment>
  );
};

export default RegisterLabConfirmBell;
