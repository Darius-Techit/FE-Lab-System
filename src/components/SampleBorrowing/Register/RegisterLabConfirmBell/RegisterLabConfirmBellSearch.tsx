import { useEffect } from "react";
import { RegisterLabConfirmBellSearchProps } from "../../../../utils/props/SampleBorrowing";
import SampleBorrowingApi from "../../../../api/SampleBorrowing/SampleBorrowing";
import { IRegisterLabConfirmBell } from "../../../../utils/interface/SampleBorrowing";
import { ConvertAllDate } from "../../../../utils/helper/convert";
import { Toast } from "../../../../utils/helper/Toasts";

const RegisterLabConfirmBellSearch = ({
  page,
  setPage,
  setIsLoading,
  activeSort,
  setRegisterLabConfirmBellList,
  refreshKey,
  filterRegister,
  modal,
}: RegisterLabConfirmBellSearchProps) => {
  const fetchRegisterLabConfirmBellList = async () => {
    setIsLoading(true);
    try {
      const response = await SampleBorrowingApi.getRegisterLabConfirmBellList(
        page,
        filterRegister,
        activeSort
      );

      if (response.status === 201) {
        setIsLoading(false);
        if (page === 1) {
          const customData = response.data.data.map(
            (item: IRegisterLabConfirmBell) => {
              return {
                ...item,
                Register_Borrow_Date: ConvertAllDate(item.Register_Borrow_Date),
                ETD_Take_Sample: ConvertAllDate(item.ETD_Take_Sample),
              };
            }
          );
          setRegisterLabConfirmBellList(customData);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          const customData = response.data.data.map(
            (item: IRegisterLabConfirmBell) => {
              return {
                ...item,
                Register_Borrow_Date: ConvertAllDate(item.Register_Borrow_Date),
                ETD_Take_Sample: ConvertAllDate(item.ETD_Take_Sample),
              };
            }
          );

          setRegisterLabConfirmBellList((prev: IRegisterLabConfirmBell[]) => {
            const existingLabNos = new Set(prev.map((item) => item.Lab_No)); // Create a set of existing Lab_Nos
            const newData = customData.filter(
              (item: IRegisterLabConfirmBell) =>
                !existingLabNos.has(item.Lab_No)
            ); // Filter new data

            // Update existing entries and combine with new data
            const updatedList = prev.map((item) => {
              const foundItem = customData.find(
                (newItem: IRegisterLabConfirmBell) =>
                  newItem.Lab_No === item.Lab_No
              );
              return foundItem ? { ...item, ...foundItem } : item; // Update existing item or return as is
            });

            return [...updatedList, ...newData]; // Combine updated entries with new data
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

  useEffect(() => {
    if (modal) fetchRegisterLabConfirmBellList();
  }, [page, activeSort, refreshKey, modal]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey, modal]);

  return <div></div>;
};

export default RegisterLabConfirmBellSearch;
