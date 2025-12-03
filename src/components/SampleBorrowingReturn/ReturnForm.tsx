import { useEffect, useState } from "react";
import { ReturnFormProps } from "../../utils/props/SampleBorrowingReturn";
import Modal from "../Modal/Modal";
import ModalHeader from "../Modal/ModalHeader";
import ModalBody from "../Modal/ModalBody";
import ModalFooter from "../Modal/ModalFooter";
import Input from "../common/Input";
import SampleBorrowingReturnApi from "../../api/SampleBorrowingReturn/SampleBorrowingReturn";
import { Toast } from "../../utils/helper/Toasts";

const ReturnForm = ({
  modal,
  setModal,
  data,
  setRefreshKey,
}: ReturnFormProps) => {
  const [userInfo, setUserInfo] = useState({
    UserID: "",
    User_Name: "",
    Department: "",
    Category: "",
  });

  const fetchRegisterReturnInfo = async () => {
    try {
      const response = await SampleBorrowingReturnApi.getRegisterReturnInfo();

      if (response.status === 200) {
        setUserInfo(response.data.user);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (modal) {
      fetchRegisterReturnInfo();
    }
  }, [modal]);

  // ACTION
  const handleSubmit = async () => {
    try {
      const response = await SampleBorrowingReturnApi.addRegisterReturnInfo({
        ID_Register_Test: data.ID_Register_Test,
        Lab_No: data.Lab_No,
      });

      if (response.status === 201) {
        setModal(!modal);
        setRefreshKey((oldKey: any) => oldKey + 1);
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
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };
  // ACTION

  return (
    <Modal
      alignModel="center"
      classNameWidth="w-[600px]"
      openModal={modal}
      setOpenModal={setModal}
    >
      <ModalHeader setOpenModal={setModal}>
        {data.Lab_Status === "Return" ? "Already Returned" : "Requested Return"}{" "}
        {""}
        (By Lab and DEV side)
      </ModalHeader>
      <ModalBody>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <Input
              label={"ID Number"}
              type="text"
              name="User_Name"
              value={userInfo.UserID}
              classNameLabel={"mb-2 tracking-wide"}
              customClassNameInput={"dark:bg-[#202940] dark:text-white"}
              readonly
            />
          </div>
          <div>
            <Input
              label={"Staff Name"}
              type="text"
              name="Staff_Name"
              value={userInfo.User_Name}
              classNameLabel={"mb-2 tracking-wide"}
              customClassNameInput={"dark:bg-[#202940] dark:text-white"}
              readonly
            />
          </div>
          <div>
            <Input
              label={"Department"}
              type="text"
              name="Department"
              value={`${userInfo.Department} ${
                userInfo.Category ? `- ${userInfo.Category}` : ""
              }`}
              classNameLabel={"mb-2 tracking-wide"}
              customClassNameInput={"dark:bg-[#202940] dark:text-white"}
              readonly
            />
          </div>
        </div>
      </ModalBody>
      <ModalFooter setOpenModal={setModal} handleSubmit={handleSubmit} />
    </Modal>
  );
};

export default ReturnForm;
