import React, { useEffect, useState } from "react";
import { RegisterLabConfirmDestroyProps } from "../../../utils/props/SampleBorrowing";
import Modal from "../../Modal/Modal";
import ModalHeader from "../../Modal/ModalHeader";
import ModalBody from "../../Modal/ModalBody";
import RegisterLabConfirmDestroyTable from "./RegisterLabConfirmDestroy/RegisterLabConfirmDestroyTable";
import {
  REGISTER_LAB_CONFIRM_DESTROY_ACTIVE_SORT,
  REGISTER_LAB_CONFIRM_DESTROY_TABLE,
} from "../../../utils/contanst/SampleBorrowing";
import { IRegisterLabConfirmDestroy } from "../../../utils/interface/SampleBorrowing";
import RegisterLabConfirmDestroySearch from "./RegisterLabConfirmDestroy/RegisterLabConfirmDestroySearch";

const RegisterLabConfirmDestroy = ({
  modal,
  setModal,
}: RegisterLabConfirmDestroyProps) => {
  const [registerLabConfirmDestroylList, setRegisterLabConfirmDestroyList] =
    useState<IRegisterLabConfirmDestroy[]>([]);
  const [activeSort, setActiveSort] = useState(
    REGISTER_LAB_CONFIRM_DESTROY_ACTIVE_SORT
  );
  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [getChooseRow, setGetChooseRow] = useState<
    IRegisterLabConfirmDestroy | any
  >({});

  useEffect(() => {}, [getChooseRow]);

  return (
    <React.Fragment>
      <Modal
        classNameWidth="w-[1200px]"
        alignModel="center"
        openModal={modal}
        setOpenModal={setModal}
      >
        <ModalHeader setOpenModal={setModal}>Destroy List</ModalHeader>
        <ModalBody>
          <RegisterLabConfirmDestroySearch
            page={page}
            setPage={setPage}
            setIsLoading={setIsLoading}
            activeSort={activeSort}
            setRegisterLabConfirmDestroyList={setRegisterLabConfirmDestroyList}
            refreshKey={refreshKey}
            setRefreshKey={setRefreshKey}
            modal={modal}
          />
          <RegisterLabConfirmDestroyTable
            header={REGISTER_LAB_CONFIRM_DESTROY_TABLE}
            activeSort={activeSort}
            setActiveSort={setActiveSort}
            page={page}
            setPage={setPage as any}
            data={registerLabConfirmDestroylList}
            isLoading={isLoading}
            setGetChooseRow={setGetChooseRow}
          />
        </ModalBody>
      </Modal>
    </React.Fragment>
  );
};

export default RegisterLabConfirmDestroy;
