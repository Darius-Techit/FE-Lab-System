import Card from "../../components/common/Card";
import Typography from "../../components/common/Typography";
import ReturnSearch from "../../components/SampleBorrowingReturn/ReturnSearch";
import ReturnTable from "../../components/SampleBorrowingReturn/ReturnTable";
import {
  REGISTER_RETURN_ACTIVE_SORT,
  REGISTER_RETURN_TABLE,
} from "../../utils/contanst/SampleBorrowingReturn";
import { useEffect, useState } from "react";
import { IReturn } from "../../utils/interface/SampleBorrowingReturn";
import ReturnForm from "../../components/SampleBorrowingReturn/ReturnForm";
import { useAppSelector } from "../../hook/useAppSelector";
import { RootState } from "../../store";
import { swalWithBootstrapButtons, Toast } from "../../utils/helper/Toasts";
import SampleBorrowingReturnApi from "../../api/SampleBorrowingReturn/SampleBorrowingReturn";
import ReturnRemarkByLab from "../../components/SampleBorrowingReturn/ReturnRemarkByLab";

const SampleBorrowingReturn = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const [returnList, setReturnList] = useState<IReturn[]>([]);
  const [getChooseRowReturnList, setGetChooseRowReturnList] = useState<
    IReturn | any
  >({});
  const [activeSortReturnList, setActiveSortReturnList] = useState(
    REGISTER_RETURN_ACTIVE_SORT
  );
  const [isLoadingReturnList, setIsLoadingReturnList] =
    useState<boolean>(false);
  const [pageReturnList, setPageReturnList] = useState<number>(1);
  const [refreshKeyReturnList, setRefreshKeyReturnList] = useState<number>(0);
  const [clickColumnReturnList, setClickColumnReturnList] =
    useState<string>("");
  const [modalFormReturnList, setModalFormReturnList] =
    useState<boolean>(false);
  const [modalRemarkByLab, setModalRemarkByLab] = useState<boolean>(false);

  // ACTION
  useEffect(() => {
    if (
      getChooseRowReturnList &&
      Object.keys(getChooseRowReturnList).length !== 0
    ) {
      switch (clickColumnReturnList) {
        case "Lab_No":
          onClickRegisterReturnList(getChooseRowReturnList);
          break;
        case "Return_Status":
          if (
            (user.department === import.meta.env.VITE_LAB ||
              user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") &&
            getChooseRowReturnList.Staff_ID !== null
          ) {
            if (getChooseRowReturnList.Lab_Status === "Return") {
              Toast.fire({
                icon: "error",
                title: "Lab Status is Return. Can't confirm it!",
              });
            } else {
              onClickReturnStatus(getChooseRowReturnList);
            }
          } else {
            Toast.fire({
              icon: "error",
              title: "Lab No not registered to return!",
            });
          }
          break;
        case "Lab_Remark": //Lab note to remark
          if (
            (user.department === import.meta.env.VITE_LAB ||
              user.department === import.meta.env.VITE_IT) &&
            user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") &&
            getChooseRowReturnList.Staff_ID !== null
          ) {
            onClickRemarkByLab(getChooseRowReturnList);
          } else {
            Toast.fire({
              icon: "error",
              title: "Lab No not registered to return!",
            });
          }
          break;
        default:
          break;
      }
    }
  }, [getChooseRowReturnList, clickColumnReturnList]);

  const onClickRegisterReturnList = (getChooseRowReturnList: IReturn) => {
    if (
      getChooseRowReturnList &&
      Object.keys(getChooseRowReturnList).length !== 0 &&
      (getChooseRowReturnList.Staff_ID === null ||
        [null, "", "Return"].includes(getChooseRowReturnList.Lab_Status))
    ) {
      setModalFormReturnList(!modalFormReturnList);
    }
  };

  const onClickReturnStatus = async (getChooseRowReturnList: IReturn) => {
    if (
      getChooseRowReturnList &&
      Object.keys(getChooseRowReturnList).length !== 0 &&
      !getChooseRowReturnList.Return_Status
    ) {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          text: "You won't be able to recover this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, confirm it!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            try {
              const response =
                await SampleBorrowingReturnApi.confirmReturnStatusRegisterBorrow(
                  {
                    ID_Register_Test: getChooseRowReturnList.ID_Register_Test,
                    Lab_No: getChooseRowReturnList.Lab_No,
                  }
                );

              if (response.status === 200) {
                setRefreshKeyReturnList((oldKey: any) => oldKey + 1);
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
          }
        });
    }
  };

  const onClickRemarkByLab = (getChooseRowReturnList: IReturn) => {
    if (
      getChooseRowReturnList &&
      Object.keys(getChooseRowReturnList).length !== 0
    ) {
      setModalRemarkByLab(!modalRemarkByLab);
    }
  };
  // ACTION

  return (
    <div>
      <Card>
        <Typography
          name={"Return (Take back Sample)"}
          className={
            "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
          }
        />
        <ReturnSearch
          page={pageReturnList}
          setPage={setPageReturnList}
          setIsLoading={setIsLoadingReturnList}
          activeSort={activeSortReturnList}
          setReturnList={setReturnList}
          refreshKey={refreshKeyReturnList}
        />

        <ReturnTable
          header={REGISTER_RETURN_TABLE}
          activeSort={activeSortReturnList}
          setActiveSort={setActiveSortReturnList}
          setGetChooseRow={setGetChooseRowReturnList}
          isLoading={isLoadingReturnList}
          page={pageReturnList}
          setPage={setPageReturnList as any}
          data={returnList}
          setClickColumn={setClickColumnReturnList}
        />

        {modalFormReturnList && (
          <ReturnForm
            modal={modalFormReturnList}
            setModal={setModalFormReturnList}
            data={getChooseRowReturnList}
            setRefreshKey={setRefreshKeyReturnList}
          />
        )}

        {modalRemarkByLab && (
          <ReturnRemarkByLab
            modal={modalRemarkByLab}
            setModal={setModalRemarkByLab}
            data={getChooseRowReturnList}
            setRefreshKey={setRefreshKeyReturnList}
          />
        )}
      </Card>
    </div>
  );
};

export default SampleBorrowingReturn;
