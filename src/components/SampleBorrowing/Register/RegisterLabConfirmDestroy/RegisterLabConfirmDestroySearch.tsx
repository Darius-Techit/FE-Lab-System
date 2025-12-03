import { useEffect } from "react";
import { RegisterLabConfirmDestroySearchProps } from "../../../../utils/props/SampleBorrowing";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../utils/helper/Toasts";
import SampleBorrowingApi from "../../../../api/SampleBorrowing/SampleBorrowing";
import { IRegisterLabConfirmDestroy } from "../../../../utils/interface/SampleBorrowing";
import Button from "../../../common/Button";

const RegisterLabConfirmDestroySearch = ({
  page,
  setPage,
  setIsLoading,
  activeSort,
  setRegisterLabConfirmDestroyList,
  refreshKey,
  setRefreshKey,
  modal,
}: RegisterLabConfirmDestroySearchProps) => {
  const fetchRegisterLabConfirmDestroy = async () => {
    setIsLoading(true);

    try {
      const response =
        await SampleBorrowingApi.getRegisterLabConfirmDestroyList(
          page,
          {},
          activeSort
        );

      if (response.status === 201) {
        setIsLoading(false);

        if (page === 1) {
          setRegisterLabConfirmDestroyList(response.data.data);
        } else {
          if (response.data.data.length === 0) {
            setPage(page - 1);
          }

          setRegisterLabConfirmDestroyList(
            (prev: IRegisterLabConfirmDestroy[]) => {
              const existingLabNos = new Set(prev.map((item) => item.Lab_No)); // Create a set of existing Lab_Nos
              const newData = response.data.data.filter(
                (item: IRegisterLabConfirmDestroy) =>
                  !existingLabNos.has(item.Lab_No)
              ); // Filter new data

              // Update existing entries and combine with new data
              const updatedList = prev.map((item) => {
                const foundItem = response.data.data.find(
                  (newItem: IRegisterLabConfirmDestroy) =>
                    newItem.Lab_No === item.Lab_No
                );
                return foundItem ? { ...item, ...foundItem } : item; // Update existing item or return as is
              });

              return [...updatedList, ...newData]; // Combine updated entries with new data
            }
          );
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
    if (modal) fetchRegisterLabConfirmDestroy();
  }, [page, activeSort, refreshKey, modal]);

  useEffect(() => {
    setPage(1);
  }, [activeSort, refreshKey]);

  // ACTION
  const onDestroyAll = async () => {
    swalWithBootstrapButtons
      .fire({
        title: "Are you sure?",
        text: "Destroy all data",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, destroy it!",
        cancelButtonText: "No, cancel",
        reverseButtons: true,
      })
      .then(async (result) => {
        if (result.isConfirmed) {
          try {
            const response =
              await SampleBorrowingApi.destroyAllRegisterLabConfirmDestroy();

            if (response.status === 201) {
              swalWithBootstrapButtons.fire({
                title: "Destroy",
                text: response.data.message,
                icon: "success",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
            } else {
              swalWithBootstrapButtons.fire({
                title: "Error",
                text: response.data.message,
                icon: "error",
              });
            }
          } catch (error: any) {
            console.log(error);
            Toast.fire({
              icon: "error",
              title: error.response.data.message,
            });
          }
        }
      });
  };
  // ACTION

  return (
    <div>
      <div className="flex flex-row justify-end">
        <Button
          label={"Destroy All"}
          type="button"
          className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
          onClick={() => onDestroyAll()}
        />
      </div>
    </div>
  );
};

export default RegisterLabConfirmDestroySearch;
