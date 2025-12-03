import { useEffect } from "react";
import { ReturnLabConfirmBellSearchProps } from "../../../utils/props/SampleBorrowingReturn";
import { Toast } from "../../../utils/helper/Toasts";
import SampleBorrowingReturnApi from "../../../api/SampleBorrowingReturn/SampleBorrowingReturn";
import { IReturnLabConfirmBell } from "../../../utils/interface/SampleBorrowingReturn";
import { ConvertAllDate } from "../../../utils/helper/convert";

const ReturnLabConfirmBellSearch = ({
  page,
  setPage,
  setIsLoading,
  activeSort,
  setReturnLabConfirmBellList,
  refreshKey,
  filterReturn,
  modal,
}: ReturnLabConfirmBellSearchProps) => {
  const fetchReturnLabConfirmBellList = async () => {
    setIsLoading(true);

    try {
      const response =
        await SampleBorrowingReturnApi.getReturnLabConfirmBellList(
          page,
          filterReturn,
          activeSort
        );

      if (response.status === 201) {
        setIsLoading(false);

        if (page === 1) {
          const customData = response.data.data.map(
            (item: IReturnLabConfirmBell) => {
              return {
                ...item,
                Requested_Take_Back_Date: ConvertAllDate(
                  item.Requested_Take_Back_Date
                ),
              };
            }
          );
          setReturnLabConfirmBellList(customData);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          const customData = response.data.data.map(
            (item: IReturnLabConfirmBell) => {
              return {
                ...item,
                Requested_Take_Back_Date: ConvertAllDate(
                  item.Requested_Take_Back_Date
                ),
              };
            }
          );

          setReturnLabConfirmBellList((prev: IReturnLabConfirmBell[]) => {
            const existingLabNos = new Set(prev.map((item) => item.Lab_No)); // Create a set of existing Lab_Nos
            const newData = customData.filter(
              (item: IReturnLabConfirmBell) => !existingLabNos.has(item.Lab_No)
            ); // Filter new data

            // Update existing entries and combine with new data
            const updatedList = prev.map((item) => {
              const foundItem = customData.find(
                (newItem: IReturnLabConfirmBell) =>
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
    if (modal) fetchReturnLabConfirmBellList();
  }, [page, activeSort, refreshKey, modal]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey, modal]);
  return <div></div>;
};

export default ReturnLabConfirmBellSearch;
