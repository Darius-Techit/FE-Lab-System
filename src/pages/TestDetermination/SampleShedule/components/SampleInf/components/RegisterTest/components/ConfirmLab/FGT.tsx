import { useEffect, useState } from "react";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import NoData from "../../../../../../../../../assets/images/no-data.jpg";
import Button from "../../../../../../../../../components/common/Button";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../../../../../../utils/helper/Toasts";
import { useAppSelector } from "../../../../../../../../../hook/useAppSelector";
import { RootState } from "../../../../../../../../../store";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import { FiPlusSquare } from "react-icons/fi";
import { ConvertAllDate } from "../../../../../../../../../utils/helper/convert";

type Props = {
  registerTestData: IRegisterTest;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  setRefreshKey: (item: any) => void;
  blockConfirm: boolean;
};

const FGT = ({
  registerTestData,
  openModal,
  setOpenModal,
  setRefreshKey,
  blockConfirm,
}: Props) => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  const [fgtTestData, setFGTTestData] = useState<any>([]);
  // console.log(registerTestData.ID_Test_Type)
  const getTestTypeFGT = async (registerTestData: IRegisterTest) => {
    try {
      const responseTestType = await RegisterTestApi.getInfoFGT({
        ID_Register_Test: registerTestData.ID_Register_Test,
        Season: registerTestData.Season,
        Article: registerTestData.Article,
        Lab_No: registerTestData.Lab_No,
      });
      const responseMethod = await RegisterTestApi.getInfoFGTMethod({
        ID_Register_Test: registerTestData.ID_Register_Test,
        Season: registerTestData.Season,
        Article: registerTestData.Article,
        Lab_No: registerTestData.Lab_No,
      });
      const transferMethod = responseMethod.data.data.map((item: any) => {
        return {
          ID_Method: item.ID_Method,
          ID_Test_Type: item.ID_Test_Type,
          ID_Register_Test: item.ID_Register_Test,
          Season: item.Season,
          Article: item.Article,
          Lab_No: item.Lab_No,
          Method_Name: item.Method_Name,
          Foot_Direction: item.Foot_Direction,
          Quantity: item.Quantity,
          Size: responseTestType.data.data.Size,
          Confirm_Lab: item.Confirm_Lab,
          Dated_Confirm_Lab: item.Dated_Confirm_Lab ? true : false,
          Dated_Confirm_Method: ConvertAllDate(item.Dated_Confirm_Lab),
        };
      });

      const transferData = {
        ID_Register_Test: responseTestType.data.data.ID_Register_Test,
        Season: responseTestType.data.data.Season,
        Article: responseTestType.data.data.Article,
        Lab_No: responseTestType.data.data.Lab_No,
        ID_Test_Type: responseTestType.data.data.ID_Test_Type,
        Test_Type: responseTestType.data.data.Test_Type,
        Pairs_Quantity: responseTestType.data.data.Pairs_Quantity,
        Form_Type: responseTestType.data.data.Form_Type,
        Stage: responseTestType.data.data.Stage,
        Main_Sub: responseTestType.data.data.Main_Sub,
        Method_List: [
          {
            Method_Name: "",
            Foot_Direction: "Foot Direction",
            // Quantity: responseTestType.data.data[0].Pairs_Quantity + " pcs",
            Quantity: "Qty(pcs)",
            Size: "Size",
            Received: "Received",
            Date_Received: "Date Received",
          },
          ...transferMethod,
        ],
      };

      setFGTTestData(transferData);
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (registerTestData && openModal) {
      getTestTypeFGT(registerTestData);
    }
  }, [registerTestData, openModal]);

  const onChangeFGTConfirm = async (
    e: React.ChangeEvent<HTMLInputElement>,
    data: any
  ) => {
    const idMethod = data.ID_Method;

    const updatedMethodList = fgtTestData.Method_List.map((item: any) => {
      if (item.ID_Method === idMethod) {
        return {
          ...item,
          Confirm_Lab: e.target.checked ? true : false,
        };
      }
      return item;
    });

    setFGTTestData((prevData: any) => ({
      ...prevData,
      Method_List: updatedMethodList,
    }));
  };

  const onChangeQuantities = (e: any, idMethod: any) => {
    const quantity = e.target.value;
    setFGTTestData((prev: any) => ({
      ...prev,
      Method_List: prev.Method_List.map((item: any) =>
        item.ID_Method === idMethod ? { ...item, Quantity: quantity } : item
      ),
    }));
  };

  const confirmLabReceiving = async () => {
    if (registerTestData) {
      try {
        // console.log(fgtTestData);
        const response = await RegisterTestApi.confirmFGTMethod(fgtTestData);
        if (response.data.status === 200) {
          setRefreshKey((oldKey: any) => oldKey + 1);
          setOpenModal(!openModal);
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
        console.log(error);
      }
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Finished Good & Register Test",
      });
    }
  };

  const confirmLabAllReceiving = async () => {
    swalWithBootstrapButtons
      .fire({
        title: "Are you sure?",
        text: "Confirm all test methods!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes",
        cancelButtonText: "No, cancel",
        reverseButtons: true,
      })
      .then(async (result) => {
        if (result.isConfirmed) {
          const confirmAllData = fgtTestData.Method_List.map((item: any) => {
            return {
              ...item,
              Confirm_Lab: true,
            };
          });
          setFGTTestData((prevData: any) => ({
            ...prevData,
            Method_List: confirmAllData,
          }));
        }
      });
  };

  return (
    <div>
      {fgtTestData.length === 0 ? (
        <div className="text-center mb-10">
          <img
            src={NoData}
            alt="no_data"
            className="w-[250px] block m-auto object-cover"
          />
          <h4 className="text-lg tracking-wider">No data available</h4>
        </div>
      ) : (
        <>
          <div className="block w-full overflow-x-auto bg-white dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
            <div className="text-base">
              Quantity: {fgtTestData.Pairs_Quantity}
            </div>
            {(registerTestData.ID_Test_Type === "Optional Test" || registerTestData.ID_Test_Type === "Optional Test - Pass First") && (
              <>
                <div className="text-base mt-1">
                  Buffer Rate: {registerTestData.Buffer_Rate}%
                </div>
              </>
            )}
            <table className="w-full text-left table-auto min-w-max mt-3">
              <thead className="bg-[#2761e2] text-white">
                <tr>
                  {fgtTestData.Method_List.map(
                    (itemMethodName: any, indexMethodName: number) => (
                      <th
                        className="p-4 border border-blue-gray-100 bg-blue-gray-50"
                        key={indexMethodName}
                      >
                        <p className="block font-sans text-center antialiased font-normal leading-none text-blue-gray-900">
                          {itemMethodName.Method_Name}
                        </p>
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {fgtTestData.Method_List.map(
                    (itemFootDirection: any, indexFootDirection: number) => (
                      <td
                        className="p-4 border border-blue-gray-50"
                        key={indexFootDirection}
                      >
                        {itemFootDirection.Foot_Direction ===
                          "Foot Direction" ? (
                          <p className="flex items-center font-sans antialiased font-normal leading-normal text-blue-gray-900">
                            {itemFootDirection.Foot_Direction}
                          </p>
                        ) : (
                          <p className="flex items-center justify-center font-sans antialiased font-normal leading-normal text-blue-gray-900">
                            {itemFootDirection.Foot_Direction}
                          </p>
                        )}
                      </td>
                    )
                  )}
                </tr>
                <tr>
                  {fgtTestData.Method_List.map(
                    (itemQuantity: any, indexQuantity: number) => (
                      <td
                        className="p-4 border border-blue-gray-50"
                        key={indexQuantity}
                      >
                        {itemQuantity.Quantity === "Qty(pcs)" ? (
                          <p className="flex items-center font-sans antialiased font-normal leading-normal text-blue-gray-900">
                            {itemQuantity.Quantity}
                          </p>
                        ) : (
                          <p className="flex items-center justify-center font-sans antialiased font-normal leading-normal text-blue-gray-900">
                            {user.department === import.meta.env.VITE_IT ||
                              user.permission ===
                              import.meta.env.VITE_SUPERVISOR ||
                              [
                                "29409",
                                "20770",
                                "32071",
                                "33643",
                                "33809",
                              ].includes(user.userid) ? (
                              <>
                                {registerTestData.Delivery_Status !==
                                  "Completed" ? (
                                  <>
                                    <input
                                      type="number"
                                      value={itemQuantity.Quantity}
                                      className="w-[40px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500  p-1.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                      onChange={(e) =>
                                        onChangeQuantities(
                                          e,
                                          itemQuantity.ID_Method
                                        )
                                      }
                                    />
                                  </>
                                ) : (
                                  <>{itemQuantity.Quantity}</>
                                )}
                              </>
                            ) : (
                              <>{itemQuantity.Quantity}</>
                            )}
                          </p>
                        )}
                      </td>
                    )
                  )}
                </tr>
                <tr>
                  {fgtTestData.Method_List.map(
                    (itemSize: any, indexQuantity: number) => (
                      <td
                        className="p-4 border border-blue-gray-50"
                        key={indexQuantity}
                      >
                        {itemSize.Size === "Size" ? (
                          <p className="flex items-center font-sans antialiased font-normal leading-normal text-blue-gray-900">
                            {itemSize.Size}
                          </p>
                        ) : (
                          <p className="flex items-center justify-center font-sans antialiased font-normal leading-normal text-blue-gray-900">
                            {itemSize.Size}
                          </p>
                        )}
                      </td>
                    )
                  )}
                </tr>
                <tr>
                  {fgtTestData.Method_List.map(
                    (itemReceived: any, indexQuantity: number) => (
                      <td
                        className="p-4 border border-blue-gray-50"
                        key={indexQuantity}
                      >
                        {itemReceived.Received === "Received" &&
                          registerTestData.Delivery_Status !== "Completed" ? (
                          <>
                            {registerTestData.Delivery_Status !==
                              "Completed" ? (
                              <button
                                type="button"
                                className="flex gap-2 items-center font-sans antialiased font-normal leading-normal text-blue-gray-900 cursor-pointer"
                                onClick={confirmLabAllReceiving}
                              >
                                {itemReceived.Received}{" "}
                                <FiPlusSquare size={23} />
                                {itemReceived.Dated_Confirm_Method}
                              </button>
                            ) : (
                              <div className="flex gap-2 items-center font-sans antialiased font-normal leading-normal text-blue-gray-900 cursor-pointer">
                                {itemReceived.Received}{" "}
                                <FiPlusSquare size={23} />
                                {itemReceived.Dated_Confirm_Method}
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="flex flex-col gap-2 items-center justify-center">
                            <div>
                              <input
                                type="checkbox"
                                checked={
                                  itemReceived.Confirm_Lab
                                    ? itemReceived.Confirm_Lab
                                    : ("" as any)
                                }
                                value={
                                  itemReceived.Confirm_Lab
                                    ? itemReceived.Confirm_Lab
                                    : ("" as any)
                                }
                                className="w-4 h-4 text-green-400 bg-gray-100 border-gray-300 rounded-sm focus:ring-green-500 dark:focus:ring-green-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                onChange={(e: any) =>
                                  onChangeFGTConfirm(e, itemReceived)
                                }
                              />
                            </div>
                            <div>
                              {itemReceived.Dated_Confirm_Method}
                            </div>
                          </div>
                        )}
                      </td>
                    )
                  )}
                </tr>
                {/* <tr>
                  {fgtTestData.Method_List.map(
                    (itemDateReceived: any, indexDateReceived: number) => (
                      <td
                        className="p-4 border border-blue-gray-50"
                        key={indexDateReceived}
                      >
                        <div className="flex gap-2 items-center justify-center font-sans antialiased font-normal leading-normal text-blue-gray-900">
                          {itemDateReceived.Dated_Confirm_Method}
                        </div>
                      </td>
                    )
                  )}
                </tr> */}
              </tbody>
            </table>
          </div>
          {(user.department === import.meta.env.VITE_IT ||
            user.permission === import.meta.env.VITE_SUPERVISOR ||
            [
              "29409",
              "20770",
              "32071",
              "34155",
              "30491",
              "33643",
              "33809",
            ].includes(user.userid)) && (
              <div className="flex gap-2 justify-end items-center p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
                {registerTestData.Delivery_Status !== "Completed" &&
                  !blockConfirm && (
                    <Button
                      label={"Confirm"}
                      type="button"
                      onClick={confirmLabReceiving}
                      className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                    />
                  )}

                <Button
                  label={"Cancel"}
                  type="button"
                  onClick={() => setOpenModal(false)}
                  className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-sm px-5 py-2.5 text-center me-2 mb-2"
                />
              </div>
            )}
        </>
      )}
    </div>
  );
};

export default FGT;
