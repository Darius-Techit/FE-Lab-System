import { useEffect, useState } from "react";
import Card from "../../components/common/Card";
import Typography from "../../components/common/Typography";
import RegisterSearch from "../../components/SampleBorrowing/Register/RegisterSearch";
import RegisterTable from "../../components/SampleBorrowing/Register/RegisterTable";

import RegisterBorrowSearch from "../../components/SampleBorrowing/RegisterBorrow/RegisterBorrowSearch";
import RegisterBorrowTable from "../../components/SampleBorrowing/RegisterBorrow/RegisterBorrowTable";
import {
  FORM_TYPE,
  REGISTER_ACTIVE_SORT,
  REGISTER_BORROW_TABLE,
  REGISTER_FILTER,
  REGISTER_TABLE,
} from "../../utils/contanst/SampleBorrowing";
import {
  IRegisterBorrowing,
  IRegister,
  IRegisterFilter,
} from "../../utils/interface/SampleBorrowing";
import { useAppSelector } from "../../hook/useAppSelector";
import { RootState } from "../../store";
import RegisterForm from "../../components/SampleBorrowing/Register/RegisterForm";
import RegisterBorrowForm from "../../components/SampleBorrowing/RegisterBorrow/RegisterBorrowForm";
import { swalWithBootstrapButtons, Toast } from "../../utils/helper/Toasts";
import SampleBorrowingApi from "../../api/SampleBorrowing/SampleBorrowing";

const SampleBorrowing = () => {
  const { user } = useAppSelector((state: RootState) => state.authState);
  // REGISTER
  const [registerList, setRegisterList] = useState<IRegister[]>([]);
  const [totalRegisterList, setTotalRegisterList] = useState<IRegister[]>([]);
  const [pageRegisterList, setPageRegisterList] = useState<number>(1);
  const [isLoadingRegisterList, setIsLoadingRegisterList] =
    useState<boolean>(false);
  const [getChooseRowRegisterList, setGetChooseRowRegisterList] = useState({});
  const [activeSortRegisterList, setActiveSortRegisterList] =
    useState(REGISTER_ACTIVE_SORT);
  const [modalRegisterList, setModalRegisterList] = useState<boolean>(false);
  const [refreshKeyRegisterList, setRefreshKeyRegisterList] =
    useState<number>(0);
  // REGISTER

  // REGISTER BORROW
  const [filterRegisterList, setfilterRegisterList] =
    useState<IRegisterFilter>(REGISTER_FILTER);
  const [formTypeRegisterBorrowList, setFormTypeRegisterBorrowList] = useState(
    FORM_TYPE[0]
  );
  const [registerBorrowList, setRegisterBorrowList] = useState<
    IRegisterBorrowing[]
  >([]);
  const [pageRegisterBorrowList, setPageRegisterBorrowList] =
    useState<number>(1);
  const [isLoadingRegisterBorrowList, setIsLoadingRegisterBorrowList] =
    useState<boolean>(false);
  const [getChooseRowRegisterBorrowList, setGetChooseRowRegisterBorrowList] =
    useState<IRegisterBorrowing | any>({});
  const [activeSortRegisterBorrowList, setActiveSortRegisterBorrowList] =
    useState({
      sortField: REGISTER_TABLE[0].state,
      sortOrder: "asc",
    });
  const [checkFunctionRegisterBorrowList, setCheckFunctionRegisterBorrowList] =
    useState<string | null>(null);
  const [modalRegisterBorrowList, setModalRegisterBorrowList] = useState(false);
  const [refreshKeyRegisterBorrowList, setRefreshKeyRegisterBorrowList] =
    useState<number>(0);
  const [clickColumnRegisterBorrowList, setClickColumnRegisterBorrowList] =
    useState<string>("");
  // REGISTER BORROW

  // ACTION REGISTER BORROW
  useEffect(() => {
    if (
      getChooseRowRegisterBorrowList &&
      Object.keys(getChooseRowRegisterBorrowList).length !== 0 &&
      (user.department === import.meta.env.VITE_LAB ||
        user.department === import.meta.env.VITE_IT) &&
      user.showAll === (import.meta.env.VITE_SHOW_ALL === "true")
    ) {
      switch (clickColumnRegisterBorrowList) {
        case "Borrow_Status":
          onClickBorrowStatusRegisterBorrowList(getChooseRowRegisterBorrowList);
          break;
        case "Return_Status":
          onClickReturnStatusRegisterBorrowList(getChooseRowRegisterBorrowList);
          break;
        default:
          break;
      }
    }
  }, [clickColumnRegisterBorrowList, getChooseRowRegisterBorrowList]);

  const onClickBorrowStatusRegisterBorrowList = async (
    data: IRegisterBorrowing
  ) => {
    if (data.Borrow_Status === null) {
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
                await SampleBorrowingApi.confirmBorrowStatusRegisterBorrow(
                  data.ID,
                  data.ID_Register_Test,
                  data.Lab_No
                );

              if (response.status === 200) {
                swalWithBootstrapButtons.fire({
                  title: "Confirm",
                  text: response.data.message,
                  icon: "success",
                });
                setRefreshKeyRegisterBorrowList((oldKey: any) => oldKey + 1);
              } else {
                swalWithBootstrapButtons.fire({
                  title: "Error",
                  text: response.data.message,
                  icon: "error",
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

  const onClickReturnStatusRegisterBorrowList = async (
    data: IRegisterBorrowing
  ) => {
    if (data.Lab_Status === "Cancel")
      return swalWithBootstrapButtons.fire({
        title: "Error",
        text: "Lab Status has been cancel!",
        icon: "error",
      });

    if (data.Return_Status === null) {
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
                await SampleBorrowingApi.confirmReturnStatusRegisterBorrow(
                  data.ID,
                  data.ID_Register_Test,
                  data.Lab_No
                );

              if (response.status === 200) {
                swalWithBootstrapButtons.fire({
                  title: "Confirm",
                  text: response.data.message,
                  icon: "success",
                });
                setRefreshKeyRegisterBorrowList((oldKey: any) => oldKey + 1);
              } else {
                swalWithBootstrapButtons.fire({
                  title: "Error",
                  text: response.data.message,
                  icon: "error",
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
  // ACTION REGISTER BORROW

  return (
    <div>
      <Card>
        {/* REGISTER */}
        <Typography
          name={"Register"}
          className={
            "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
          }
        />
        <RegisterSearch
          page={pageRegisterList}
          setPage={setPageRegisterList}
          setIsLoading={setIsLoadingRegisterList}
          activeSort={activeSortRegisterList}
          setRegisterList={setRegisterList}
          setTotalRegisterList={setTotalRegisterList}
          refreshKey={refreshKeyRegisterList}
          setFormType={setFormTypeRegisterBorrowList}
          setfilterRegisterList={setfilterRegisterList}
        />
        <RegisterTable
          header={REGISTER_TABLE}
          activeSort={activeSortRegisterList}
          setActiveSort={setActiveSortRegisterList}
          setGetChooseRow={setGetChooseRowRegisterList}
          isLoading={isLoadingRegisterList}
          page={pageRegisterList}
          setPage={setPageRegisterList as any}
          data={registerList}
          total={totalRegisterList}
          setModal={setModalRegisterList}
        />

        {/* CONFIRM LAB , IT => SUPPERVISOR, USER*/}
        {(user.department === import.meta.env.VITE_LAB ||
          user.department === import.meta.env.VITE_IT) &&
          user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
            <RegisterForm
              data={getChooseRowRegisterList}
              modal={modalRegisterList}
              setModal={setModalRegisterList}
              setRefreshKey={setRefreshKeyRegisterList}
            />
          )}
        {/* CONFIRM LAB */}

        {/* REGISTER */}

        {/* REGISTER BORROW */}
        <Typography
          name={"Register Borrow"}
          className={
            "text-2xl font-bold subpixel-antialiased tracking-wider my-5"
          }
        />
        <RegisterBorrowSearch
          registerListDataSingle={getChooseRowRegisterList}
          setCheckFunction={setCheckFunctionRegisterBorrowList}
          setModal={setModalRegisterBorrowList}
          setRegisterBorrowList={setRegisterBorrowList}
          page={pageRegisterBorrowList}
          setPage={setPageRegisterBorrowList}
          activeSort={activeSortRegisterBorrowList}
          filterRegisterList={filterRegisterList}
          setIsLoading={setIsLoadingRegisterBorrowList}
          refreshKey={refreshKeyRegisterBorrowList}
          setRefreshKey={setRefreshKeyRegisterBorrowList as any}
          registerBorrowListDataSingle={getChooseRowRegisterBorrowList}
        />
        <RegisterBorrowTable
          header={REGISTER_BORROW_TABLE}
          activeSort={activeSortRegisterBorrowList}
          setActiveSort={setActiveSortRegisterBorrowList}
          setGetChooseRow={setGetChooseRowRegisterBorrowList}
          isLoading={isLoadingRegisterBorrowList}
          page={pageRegisterBorrowList}
          setPage={setPageRegisterBorrowList as any}
          data={registerBorrowList}
          setClickColumn={setClickColumnRegisterBorrowList}
        />
        <RegisterBorrowForm
          modal={modalRegisterBorrowList}
          setModal={setModalRegisterBorrowList}
          registerListData={getChooseRowRegisterList}
          checkFunction={checkFunctionRegisterBorrowList}
          formType={formTypeRegisterBorrowList}
          setRefreshKey={setRefreshKeyRegisterBorrowList}
          registerBorrowListDataSingle={getChooseRowRegisterBorrowList}
        />

        {/* REGISTER BORROW */}
      </Card>
    </div>
  );
};

export default SampleBorrowing;
