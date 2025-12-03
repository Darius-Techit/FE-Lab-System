import { useEffect, useState } from "react";
import { IRegisterTest } from "../../../../../../../../../interface/RegisterTest";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import Button from "../../../../../../../../../components/common/Button";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";

type Props = {
  registerTestData: IRegisterTest;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
};
const FailItem = ({
  registerTestData,
  getNameColumn,
  setGetNameColumn,
}: Props) => {
  const [openModalFailItem, setOpenModalFailItem] = useState<boolean>(false);

  const [durabilityTest, setDurabilityTest] = useState<any>([]);
  const [colorTest, setColorTest] = useState<any>([]);

  const getFailItem = async () => {
    try {
      const response = await RegisterTestApi.checkFailItem(registerTestData);

      if (response.data.status === 200) {
        setOpenModalFailItem(!openModalFailItem);

        const durability = response.data.data
          .map((item: any) => {
            if (item.Test_Type === "Durability Test") {
              return item;
            }
          })
          .filter((item: any) => item !== undefined);
        setDurabilityTest(durability);

        const color = response.data.data
          .map((item: any) => {
            if (item.Test_Type === "Color Test") {
              return item;
            }
          })
          .filter((item: any) => item !== undefined);
        setColorTest(color);
      } else {
        setGetNameColumn("");
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (getNameColumn === "Failed_Item") {
      if (
        registerTestData.Failed_Item &&
        ["Testing", "Completed"].includes(
          registerTestData.Delivery_Status.split("*")[0]
        )
      ) {
        getFailItem();
      } else {
        setGetNameColumn("");
      }
    }
  }, [getNameColumn, registerTestData]);
  useEffect(() => {
    if (!openModalFailItem) {
      setGetNameColumn("");
    }
  }, [openModalFailItem]);
  return (
    <>
      <Modal
        alignModel="center"
        openModal={openModalFailItem}
        setOpenModal={setOpenModalFailItem}
        style={{ width: "500px" }}
      >
        <ModalHeader setOpenModal={setOpenModalFailItem}>Fail Item</ModalHeader>
        <ModalBody>
          <table className="w-full text-left table-auto min-w-max border">
            <thead className="bg-[#2761e2] text-white">
              <tr>
                <td className="p-2 bg-blue-gray-50">Method</td>
                <td className="p-2 bg-blue-gray-50">Status</td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={2}
                  className="p-2 bg-[#2761e2] text-white bg-blue-gray-50"
                >
                  Durability Test
                </td>
              </tr>
              {durabilityTest.length === 0 ? (
                <tr>
                  <td colSpan={2} className="p-2">
                    No Data
                  </td>
                </tr>
              ) : (
                durabilityTest.map((item: any, index: number) => (
                  <tr key={index}>
                    <td className="p-2">{item.Method_Name}</td>
                    <td className="p-2">FAILED</td>
                  </tr>
                ))
              )}

              <tr>
                <td
                  colSpan={2}
                  className="p-2 bg-[#2761e2] text-white bg-blue-gray-50"
                >
                  Color Test
                </td>
              </tr>
              {colorTest.length === 0 ? (
                <tr>
                  <td colSpan={2} className="p-2">
                    No Data
                  </td>
                </tr>
              ) : (
                colorTest.map((item: any, index: number) => (
                  <tr key={index}>
                    <td className="p-2">{item.Method_Name}</td>
                    <td className="p-2">FAILED</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </ModalBody>
        <div className="flex gap-2 justify-end items-center px-4 pt-4 pb-2 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
          <Button
            label={"Cancel"}
            type="button"
            onClick={() => setOpenModalFailItem(false)}
            className="text-white bg-gradient-to-r from-red-600 via-red-600 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 text-[10px] px-3 py-2.5 text-center me-2 mb-2"
          />
        </div>
      </Modal>
    </>
  );
};

export default FailItem;
