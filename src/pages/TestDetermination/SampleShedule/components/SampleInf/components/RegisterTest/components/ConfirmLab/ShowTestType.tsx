import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import FGT from "./FGT";
import CT09 from "./CT09";
import CMA from "./CMA";
import { useEffect, useState } from "react";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
// import { Toast } from "../../../../../../../../../utils/helper/Toasts";
import { useAppSelector } from "../../../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../../../store";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";

type Props = {
  titleHeader: string;
  registerTestData: IRegisterTest;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

const ShowTestType = ({
  titleHeader,
  registerTestData,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const [openModalTestType, setOpenModalTestType] = useState<boolean>(false);
  const [blockConfirm, setBlockConfirm] = useState(false);

  let widthModel = "";
  let testType = null;
  switch (titleHeader) {
    case "FGT":
      testType = (
        <FGT
          registerTestData={registerTestData}
          openModal={openModalTestType}
          setOpenModal={setOpenModalTestType}
          setRefreshKey={setRefreshKey}
          blockConfirm={blockConfirm}
        />
      );
      widthModel = "1300px";
      break;
    case "CT09":
      testType = (
        <CT09
          registerTestData={registerTestData}
          openModal={openModalTestType}
          setOpenModal={setOpenModalTestType}
          setRefreshKey={setRefreshKey}
          blockConfirm={blockConfirm}
        />
      );
      widthModel = "1300px";
      break;
    case "CMA":
      testType = (
        <CMA
          registerTestData={registerTestData}
          openModal={openModalTestType}
          setOpenModal={setOpenModalTestType}
          setRefreshKey={setRefreshKey}
          blockConfirm={blockConfirm}
        />
      );
      widthModel = "1300px";
      break;
    default:
      testType = null;
  }

  const checkConfirmLabReceiveDate = async (
    registerTestData: IRegisterTest
  ) => {
    try {
      if (
        (user.department === import.meta.env.VITE_LAB ||
          user.department === import.meta.env.VITE_IT) &&
        (user.permission === import.meta.env.VITE_ADMINISTRATOR ||
          user.permission === import.meta.env.VITE_SUPERVISOR)
      ) {
        const response = await RegisterTestApi.checkConfirmLabReceiveDate({
          ID_Register_Test: registerTestData.ID_Register_Test,
          Season: registerTestData.Season,
          Article: registerTestData.Article,
          Lab_No: registerTestData.Lab_No,
        });

        // if (response.data.status === 200) {
        //   if (response.data.data.Lab_Receive_Date === null) {
        //     setGetNameColumn("");
        //     Toast.fire({
        //       icon: "error",
        //       title: "Please confirm before opening the test method",
        //     });
        //   } else {
        //     setOpenModalTestType(!openModalTestType);
        //   }
        // }
        if (response.data.status === 200) {
          if (response.data.data.Lab_Receive_Date === null) {
            setBlockConfirm(true)
          } else {
            setBlockConfirm(false)
          }
        }
        setOpenModalTestType(!openModalTestType);
      } else {
        setOpenModalTestType(!openModalTestType);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (getNameColumn === "Lab_Receive_Date") {
      checkConfirmLabReceiveDate(registerTestData);
    }
  }, [getNameColumn, registerTestData]);

  useEffect(() => {
    if (!openModalTestType) {
      setGetNameColumn("");
    }
  }, [openModalTestType]);

  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalTestType}
        setOpenModal={setOpenModalTestType}
        style={{ width: widthModel }}
      >
        <ModalHeader setOpenModal={setOpenModalTestType}>
          {titleHeader} Test Method
        </ModalHeader>
        <ModalBody>{testType}</ModalBody>
      </Modal>
    </>
  );
};

export default ShowTestType;
