import * as Yup from "yup";
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import ReturnLabConfirmBellSearch from "./ReturnLabConfirmBell/ReturnLabConfirmBellSearch";

import { ReturnLabConfirmBellProps } from "../../utils/props/SampleBorrowingReturn";
import { IReturnLabConfirmBell } from "../../utils/interface/SampleBorrowingReturn";

import Modal from "../Modal/Modal";
import ModalHeader from "../Modal/ModalHeader";
import ModalBody from "../Modal/ModalBody";
import ModalFooter from "../Modal/ModalFooter";
import ReturnLabConfirmBellTable from "./ReturnLabConfirmBell/ReturnLabConfirmBellTable";
import {
  RETURN_LAB_CONFIRM_BELL_ACTIVE_SORT,
  RETURN_LAB_CONFIRM_BELL_CONFIRM_LAB,
  RETURN_LAB_CONFIRM_BELL_TABLE,
} from "../../utils/contanst/SampleBorrowingReturn";
import Select from "../common/Select";
import { Toast } from "../../utils/helper/Toasts";
import SampleBorrowingReturnApi from "../../api/SampleBorrowingReturn/SampleBorrowingReturn";
import TextArea from "../common/TextArea";

const ReturnLabConfirmBell = ({
  modal,
  setModal,
  filterReturn,
}: ReturnLabConfirmBellProps) => {
  const [returnLabConfirmBellList, setReturnLabConfirmBellList] = useState<
    IReturnLabConfirmBell[]
  >([]);
  const [activeSort, setActiveSort] = useState(
    RETURN_LAB_CONFIRM_BELL_ACTIVE_SORT
  );
  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [getChooseRow, setGetChooseRow] = useState<IReturnLabConfirmBell | any>(
    {}
  );

  const [modalReturnLabConfirmBell, setModalReturnLabConfirmBell] =
    useState<boolean>(false);

  // LAB CONFIRM
  const validationSchema = Yup.object().shape({
    Lab_Status: Yup.string().required("Please do not leave it blank!"),
  });

  const formik = useFormik({
    initialValues: {
      Lab_Status: "",
      Lab_Comment: "",
    },
    validationSchema,
    onSubmit: async (data) => {
      try {
        const response =
          await SampleBorrowingReturnApi.confirmReturnLabConfirmBell({
            ...data,
            ID_Register_Test: getChooseRow.ID_Register_Test,
            Lab_No: getChooseRow.Lab_No,
          });

        if (response.status === 201) {
          Toast.fire({
            icon: "success",
            title: response.data.message,
          });
          setRefreshKey((oldKey: any) => oldKey + 1);
          setModalReturnLabConfirmBell(!modalReturnLabConfirmBell);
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

  useEffect(() => {
    if (modalReturnLabConfirmBell) formik.resetForm();
  }, [modalReturnLabConfirmBell]);

  return (
    <React.Fragment>
      <Modal
        classNameWidth="w-[690px]"
        alignModel="center"
        openModal={modal}
        setOpenModal={setModal}
      >
        <ModalHeader setOpenModal={setModal}>Return List</ModalHeader>
        <ModalBody>
          <ReturnLabConfirmBellSearch
            page={page}
            setPage={setPage}
            setIsLoading={setIsLoading}
            activeSort={activeSort}
            setReturnLabConfirmBellList={setReturnLabConfirmBellList}
            refreshKey={refreshKey}
            filterReturn={filterReturn}
            modal={modal}
          />
          <ReturnLabConfirmBellTable
            header={RETURN_LAB_CONFIRM_BELL_TABLE}
            activeSort={activeSort}
            setActiveSort={setActiveSort}
            page={page}
            setPage={setPage as any}
            data={returnLabConfirmBellList}
            isLoading={isLoading}
            setGetChooseRow={setGetChooseRow}
            setModal={setModalReturnLabConfirmBell}
          />
        </ModalBody>
      </Modal>

      {/* CONFIRM OR RETURN */}
      {modalReturnLabConfirmBell && (
        <Modal
          alignModel="center"
          classNameWidth="w-[350px]"
          openModal={modalReturnLabConfirmBell}
          setOpenModal={setModalReturnLabConfirmBell}
        >
          <form onSubmit={formik.handleSubmit}>
            <ModalHeader setOpenModal={setModalReturnLabConfirmBell}>
              Lab Confirm
            </ModalHeader>
            <ModalBody>
              <div>
                <Select
                  label={"Lab Confirm"}
                  name="Lab_Status"
                  options={RETURN_LAB_CONFIRM_BELL_CONFIRM_LAB}
                  classNameLabel="mb-3"
                  value={formik.values.Lab_Status}
                  onChange={formik.handleChange}
                  helperText={
                    formik.errors.Lab_Status && formik.touched.Lab_Status
                      ? formik.errors.Lab_Status
                      : null
                  }
                />
              </div>
              <div>
                <TextArea
                  label="Lab Comment"
                  name="Lab_Comment"
                  classNameLabel={"mb-2 tracking-wide"}
                  rows={2}
                  value={formik.values.Lab_Comment}
                  onChange={formik.handleChange}
                />
              </div>
            </ModalBody>
            <ModalFooter setOpenModal={setModalReturnLabConfirmBell} />
          </form>
        </Modal>
      )}
      {/* CONFIRM OR RETURN */}
    </React.Fragment>
  );
};

export default ReturnLabConfirmBell;
