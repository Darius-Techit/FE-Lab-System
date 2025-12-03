import { useEffect, useState } from "react";
import { RegisterBorrowFormProps } from "../../../utils/props/SampleBorrowing";
import { IRegisterBorrowingMethod } from "../../../utils/interface/SampleBorrowing";
import Modal from "../../Modal/Modal";
import ModalBody from "../../Modal/ModalBody";
import ModalHeader from "../../Modal/ModalHeader";
import Input from "../../common/Input";
import SampleBorrowingApi from "../../../api/SampleBorrowing/SampleBorrowing";
import Typography from "../../common/Typography";
import CheckBox from "../../common/CheckBox";
import Button from "../../common/Button";
import { swalWithBootstrapButtons, Toast } from "../../../utils/helper/Toasts";
import { DatePicker } from "antd";
import dayjs from "dayjs";
// import { CHECK_GROUPS_FGT } from "../../../utils/contanst/SampleBorrowing";

const RegisterBorrowForm = ({
  modal,
  setModal,
  registerListData,
  checkFunction,
  formType,
  setRefreshKey,
  registerBorrowListDataSingle,
}: RegisterBorrowFormProps) => {
  const [userInfo, setUserInfo] = useState({
    UserID: "",
    User_Name: "",
    Department: "",
    Category: "",
  });
  const [etdTakeSample, setETDTakeSample] = useState<string | any>(dayjs());
  const [registerBorrowList, setRegisterBorrowList] = useState<
    IRegisterBorrowingMethod[]
  >([
    {
      Method_Name: "",
      Test_Type: "",
      Is_Borrow: false,
      Is_Check: false,
    },
  ]);

  const fetchRegisterBorrowInfo = async () => {
    try {
      const response = await SampleBorrowingApi.getRegisterBorrowInfo(
        checkFunction === "add"
          ? registerListData.ID_Register_Test
          : registerBorrowListDataSingle.ID_Register_Test,
        checkFunction === "add"
          ? registerListData.Lab_No
          : registerBorrowListDataSingle.Lab_No,
        formType
      );

      if (response.status === 200) {
        setUserInfo(response.data.user);
        const checkIsBorrowCondition =
          checkFunction === "add"
            ? []
            : registerBorrowListDataSingle.Borrow_Test_Method.split(",").map(
                (item: string) => item.trim()
              );

        const registerBorrowFormat = response.data.data.map(
          (borrowItem: IRegisterBorrowingMethod) => {
            return {
              Method_Name: borrowItem.Method_Name,
              Test_Type: borrowItem.Test_Type,
              Is_Borrow:
                checkFunction === "add"
                  ? borrowItem.Is_Borrow
                  : borrowItem.Is_Borrow === false
                  ? borrowItem.Is_Borrow
                  : !checkIsBorrowCondition.includes(borrowItem.Method_Name),
              Is_Check:
                checkFunction === "add"
                  ? false
                  : checkIsBorrowCondition.includes(borrowItem.Method_Name), //Get Data in Row
            };
          }
        );

        setETDTakeSample(
          checkFunction === "add"
            ? dayjs().add(1, "day")
            : dayjs(registerBorrowListDataSingle.ETD_Take_Sample)
        );
        setRegisterBorrowList(registerBorrowFormat);
      }
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  useEffect(() => {
    if (
      (Object.keys(registerListData).length !== 0 ||
        Object.keys(registerBorrowListDataSingle).length !== 0) &&
      modal
    )
      fetchRegisterBorrowInfo();
  }, [modal]);

  const onChangeMethod = (
    e: React.ChangeEvent<HTMLInputElement>,
    methodName: string
  ) => {
    const checked = e.target.checked;

    setRegisterBorrowList((prev: IRegisterBorrowingMethod[]) =>
      prev.map((item) =>
        item.Method_Name === methodName ? { ...item, Is_Check: checked } : item
      )
    );
  };

  const handleSubmit = async () => {
    try {
      const countCheck = registerBorrowList.filter(
        (itemBorrow) => itemBorrow.Is_Check === true
      ).length;

      if (countCheck === 0) {
        return swalWithBootstrapButtons.fire({
          title: "Error",
          text: "Please choose the least method!",
          icon: "error",
        });
      }

      //CHECK CONDITION
      switch (formType) {
        case "FGT":
          let CHECK_GROUPS_FGT: any = {
            group1: ["FGT-04", "FGT-22"],
            group2: ["FGT-08", "FGT-28", "FGT-13"],
            group3: ["FGT-30A", "FGT-30B"],
          };

          for (const group in CHECK_GROUPS_FGT) {
            const methodsInGroup = CHECK_GROUPS_FGT[group];

            const allExist = methodsInGroup.every((methodName: any) =>
              registerBorrowList.some((m: any) => m.Method_Name === methodName)
            );

            if (!allExist) {
              delete CHECK_GROUPS_FGT[group];
            }
          }
          if (Object.keys(CHECK_GROUPS_FGT).length !== 0) {
            for (const group in CHECK_GROUPS_FGT) {
              const methodsInGroup = CHECK_GROUPS_FGT[group];

              const isChecked = methodsInGroup.map((methodName: any) => {
                const method = registerBorrowList.find(
                  (m) => m.Method_Name === methodName
                );
                return method ? method.Is_Check : false;
              });

              const hasTrue = isChecked.some((status: any) => status === true);
              const hasFalse = isChecked.some(
                (status: any) => status === false
              );

              if (hasTrue && hasFalse) {
                return swalWithBootstrapButtons.fire({
                  title: "Please register the borrowing by group",
                  html: "Group one: FGT-04, FGT-22<br>Group two: FGT-08, FGT-28 and FGT-13<br>Group three: FGT-30A, FGT-30B",
                  icon: "error",
                });
              }
            }
          }
          break;
        case "CMA":
          if (countCheck !== registerBorrowList.length) {
            return swalWithBootstrapButtons.fire({
              title: "Registered Book!",
              html: "Please book all methods",
              icon: "error",
            });
          }
          break;
        case "CT09":
          break;
        default:
          break;
      }
      //CHECK CONDITION
      if (checkFunction === "add") {
        const response = await SampleBorrowingApi.addRegisterBorrow({
          ID_Register_Test: registerListData.ID_Register_Test,
          Lab_No: registerListData.Lab_No,
          Borrow_List: registerBorrowList.filter(
            (item: IRegisterBorrowingMethod) =>
              item.Is_Check === true ? item : ""
          ),
          ETD_Take_Sample: etdTakeSample,
          Form_Type: formType,
          Delivery_Status: registerListData.Delivery_Status,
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
      } else {
        const response = await SampleBorrowingApi.editRegisterBorrow(
          registerBorrowListDataSingle.ID,
          {
            ID_Register_Test: registerBorrowListDataSingle.ID_Register_Test,
            Lab_No: registerBorrowListDataSingle.Lab_No,
            Borrow_List: registerBorrowList.filter(
              (item: IRegisterBorrowingMethod) =>
                item.Is_Borrow === false ? item : ""
            ),
            ETD_Take_Sample: etdTakeSample,
            Form_Type: formType,
            Delivery_Status: registerListData.Delivery_Status,
          }
        );

        if (response.status === 200) {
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
      }
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response.data.message,
      });
    }
  };

  return (
    <Modal
      alignModel="center"
      classNameWidth="w-[800px]"
      openModal={modal}
      setOpenModal={setModal}
    >
      <ModalHeader setOpenModal={setModal}>
        {checkFunction === "add" ? "Register Borrow" : "Update Borrow"} (BY FD)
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
          <div className="col-span-3 mt-3">
            <div className="mb-3">{formType} Test Method</div>
            <div className="grid grid-cols-3 gap-2 bg-[#f9fafb] box-border p-5 rounded-lg">
              <div>
                <Typography name={"COLOR TEST"} className="text-sm mb-3" />
                <div className="grid grid-cols-2 gap-3">
                  {registerBorrowList.length !== 0 &&
                    registerBorrowList.map(
                      (colorTestItem, colorTestIndex) =>
                        colorTestItem.Test_Type === "Color Test" && (
                          <>
                            {colorTestItem.Is_Borrow ? (
                              <div
                                className="text-red-600 line-through"
                                key={colorTestIndex}
                              >
                                <CheckBox
                                  label={colorTestItem.Method_Name}
                                  type="checkbox"
                                  name={colorTestItem.Method_Name}
                                  value={colorTestItem.Is_Check}
                                  classNameLabel={
                                    "text-[14px] !whitespace-normal !break-words"
                                  }
                                  disabled={true}
                                />
                              </div>
                            ) : (
                              <CheckBox
                                key={colorTestIndex}
                                label={colorTestItem.Method_Name}
                                type="checkbox"
                                name={colorTestItem.Method_Name}
                                value={colorTestItem.Is_Check}
                                classNameLabel={
                                  "text-[14px] !whitespace-normal !break-words"
                                }
                                onChange={(
                                  e: React.ChangeEvent<HTMLInputElement>
                                ) =>
                                  onChangeMethod(e, colorTestItem.Method_Name)
                                }
                              />
                            )}
                          </>
                        )
                    )}
                </div>
              </div>
              <div className="col-span-2">
                <Typography name={"DURABILITY TEST"} className="text-sm mb-3" />
                <div className="grid grid-cols-2 gap-3">
                  {registerBorrowList.length !== 0 &&
                    registerBorrowList.map(
                      (colorTestItem, colorTestIndex) =>
                        colorTestItem.Test_Type === "Durability Test" && (
                          <>
                            {colorTestItem.Is_Borrow ? (
                              <div
                                className="text-red-600 line-through"
                                key={colorTestIndex}
                              >
                                <CheckBox
                                  label={colorTestItem.Method_Name}
                                  type="checkbox"
                                  name={colorTestItem.Method_Name}
                                  value={colorTestItem.Is_Check}
                                  classNameLabel={
                                    "text-[14px] !whitespace-normal !break-words"
                                  }
                                  disabled={true}
                                />
                              </div>
                            ) : (
                              <CheckBox
                                key={colorTestIndex}
                                label={colorTestItem.Method_Name}
                                type="checkbox"
                                name={colorTestItem.Method_Name}
                                value={colorTestItem.Is_Check}
                                classNameLabel={
                                  "text-[14px] !whitespace-normal !break-words"
                                }
                                onChange={(
                                  e: React.ChangeEvent<HTMLInputElement>
                                ) =>
                                  onChangeMethod(e, colorTestItem.Method_Name)
                                }
                              />
                            )}
                          </>
                        )
                    )}
                </div>
              </div>
            </div>
            <div className="mt-3 text-red-600 font-semibold">
              ETD Take sample:
              <span> After 1 day booking (3:00PM)</span>
            </div>
            <label className="block whitespace-nowrap font-medium">
              Booking Date
            </label>
            <div>
              <DatePicker
                name="Estimate_Destroy_Date"
                picker="date"
                className="h-[39px]"
                value={etdTakeSample === "" ? dayjs() : dayjs(etdTakeSample)}
                onChange={(_, dateString) => {
                  setETDTakeSample(dateString);
                }}
              />
            </div>
          </div>
        </div>
      </ModalBody>
      <div className="flex gap-2 justify-end items-center p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
        <button
          type="button"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          onClick={handleSubmit}
        >
          Save
        </button>
        <Button
          label={"Cancel"}
          type="button"
          onClick={() => setModal(false)}
          className="bg-red-500  hover:bg-red-500/90 focus:ring-red-400/60"
        />
      </div>
    </Modal>
  );
};

export default RegisterBorrowForm;
