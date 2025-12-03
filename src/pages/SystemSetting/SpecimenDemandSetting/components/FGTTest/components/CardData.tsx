import { MdModeEdit } from "react-icons/md";
import { IoMdTrash } from "react-icons/io";
import { IFGTForm } from "../../../../../../interface/FGTForm";
import { useEffect, useState } from "react";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { MdOutlineKeyboardDoubleArrowLeft } from "react-icons/md";

import NoData from "../../../../../../assets/images/no-data.jpg";
import { swalWithBootstrapButtons } from "../../../../../../utils/helper/Toasts";
import TestTypeApi from "../../../../../../api/TestType/TestType";
import LoadingData from "../../../../../../components/common/LoadingData";
import { pageSizeCommon } from "../../../../../../interface/Page";

type Props = {
  data: IFGTForm | any;
  page: {
    pages: number;
    pageSize: number;
    total: number | null;
  };
  setPage: (page: {
    pages: number;
    pageSize: number;
    total: number | null;
  }) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  setRefreshKey: (item: any) => void;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  setCheckFunction: (item: string) => void;
  setGetFGTTestSingle: (data: IFGTForm) => void;
  isLoading: boolean;
};

type paginationProps = {
  page: {
    pages: number;
    pageSize: number;
    total: number | null;
  };
  setPage: (page: {
    pages: number;
    pageSize: number;
    total: number | null;
  }) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
};

const Pagination = ({ page, setPage, setCurrentPage }: paginationProps) => {
  const { pages, pageSize, total } = page;
  const [enterPage, setEnterPage] = useState(1);

  let totalPages =
    total === null
      ? 1
      : total % pageSize === 0
      ? total / pageSize
      : Math.floor(total / pageSize) + 1;

  const onFirst = () => {
    setCurrentPage(1);
    setEnterPage(1);
  };

  const onPrevious = () => {
    if (pages !== 1) {
      setCurrentPage(pages - 1);
      setEnterPage(pages - 1);
    }
  };

  const onChangeEnterPage = (e: any) => {
    if (Number(e.target.value) <= totalPages) {
      setEnterPage(e.target.value);
    }
  };

  const onGo = () => {
    setCurrentPage(Number(enterPage) !== 0 ? Number(enterPage) : 1);
  };

  const onNext = () => {
    if (pages !== totalPages && total !== 0) {
      setCurrentPage(pages + 1);
      setEnterPage(pages + 1);
    }
  };

  const onLast = () => {
    setCurrentPage(totalPages);
    setEnterPage(totalPages);
  };

  useEffect(() => {
    setEnterPage(pages);
  }, [page]);

  const onChangePageSize = (event: any) => {
    setPage({ ...page, pageSize: event.target.value });
  };

  return (
    <div className="flex items-center justify-between mt-3">
      <div className="flex flex-row gap-2 items-center">
        Show
        <select
          className="w-[70px] border-[#a8b3bd]"
          value={pageSize}
          onChange={(event: any) => onChangePageSize(event)}
        >
          {pageSizeCommon.map((item, index) => (
            <option value={item.value} key={index}>
              {item.name}
            </option>
          ))}
        </select>
        entries
      </div>
      <div className="px-2 py-3">
        <ol className="flex items-center text-sm text-[#6e6a69]">
          <li>
            <button
              type="button"
              className="relative flex items-center justify-center font-medium min-w-[2rem] px-1.5 h-8 -my-3 rounded-md outline-none hover:bg-[#6e6a69]/5 focus:bg-[#6e6a69]/10 focus:ring-2 focus:ring-[#6e6a69] dark:hover:bg-[#6e6a69]/5 transition text-[#6e6a69]"
              aria-label="First"
              rel="first"
              onClick={() => onFirst()}
            >
              <MdOutlineKeyboardDoubleArrowLeft />
            </button>
          </li>
          <li>
            <button
              type="button"
              className="relative flex items-center justify-center font-medium min-w-[2rem] px-1.5 h-8 -my-3 rounded-md outline-none hover:bg-[#6e6a69]/5 focus:bg-[#6e6a69]/10 focus:ring-2 focus:ring-[#6e6a69] dark:hover:bg-[#6e6a69]/5 transition text-[#6e6a69]"
              aria-label="Previous"
              rel="prev"
              onClick={() => onPrevious()}
            >
              <MdKeyboardArrowLeft />
            </button>
          </li>
          <li>
            <input
              type="text"
              name="Page"
              className="w-[70px] border-[#a8b3bd]"
              value={enterPage}
              onChange={(e) => onChangeEnterPage(e)}
            />
            <span className="ml-2">of {totalPages}</span>
          </li>
          <li>
            <button
              type="button"
              className="text-white bg-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium text-sm px-5 py-2.5 text-center transition-all duration-300 ease-in-out hover:bg-blue-300 mx-2"
              aria-label="Next"
              rel="next"
              onClick={() => onGo()}
            >
              Go
            </button>
          </li>
          <li>
            <button
              type="button"
              className="relative flex items-center justify-center font-medium min-w-[2rem] px-1.5 h-8 -my-3 rounded-md outline-none hover:bg-[#4a4543]/5 focus:bg-[#4a4543]/10 focus:ring-2 focus:ring-[#4a4543] dark:hover:bg-gray-[#4a4543]/5 transition text-[#4a4543]"
              aria-label="Next"
              rel="next"
              onClick={() => onNext()}
            >
              <MdKeyboardArrowRight />
            </button>
          </li>
          <li>
            <button
              type="button"
              className="relative flex items-center justify-center font-medium min-w-[2rem] px-1.5 h-8 -my-3 rounded-md outline-none hover:bg-[#4a4543]/5 focus:bg-[#4a4543]/10 focus:ring-2 focus:ring-[#4a4543] dark:hover:bg-gray-[#4a4543]/5 transition text-[#4a4543]"
              aria-label="Next"
              rel="next"
              onClick={() => onLast()}
            >
              <MdOutlineKeyboardDoubleArrowRight />
            </button>
          </li>
        </ol>
      </div>
    </div>
  );
};

const CardData = ({
  data,
  page,
  setPage,
  currentPage,
  setCurrentPage,
  setRefreshKey,
  openModal,
  setOpenModal,
  setCheckFunction,
  setGetFGTTestSingle,
  isLoading,
}: Props) => {
  const onRemoveFGTTest = (idTestType: string) => {
    swalWithBootstrapButtons
      .fire({
        title: "Are you sure?",
        text: "You won't be able to recover this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel",
        reverseButtons: true,
      })
      .then(async (result) => {
        if (result.isConfirmed) {
          const response = await TestTypeApi.removeTestTypeFGT(idTestType);

          if (response.data.status === 200) {
            swalWithBootstrapButtons.fire({
              title: "Delete",
              text: response.data.message,
              icon: "success",
            });
            setRefreshKey((oldKey: any) => oldKey + 1);
            setCurrentPage(1);
          } else {
            swalWithBootstrapButtons.fire({
              title: "Error",
              text: response.data.message,
              icon: "error",
            });
          }
        }
      });
  };

  const onEditFGTTest = async (idTestType: string) => {
    if (idTestType) {
      try {
        const responseTestType = await TestTypeApi.getInfFGT(idTestType);

        const responseMethod = await TestTypeApi.getMethodFGT(idTestType);

        const transferMethod = responseMethod.data.data.map((item: any) => {
          return {
            id: item.ID_Method,
            Method_Name: item.Method_Name,
            Foot_Direction: item.Foot_Direction,
            Quantity: item.Quantity,
          };
        });

        const transferData = {
          ID_Test_Type: responseTestType.data.data[0].ID_Test_Type,
          Test_Type: responseTestType.data.data[0].Test_Type,
          Method: responseTestType.data.data[0].Method,
          Product_Level: responseTestType.data.data[0].Product_Level,
          Pairs_Quantity: responseTestType.data.data[0].Pairs_Quantity,
          Method_List: transferMethod,
        };

        setOpenModal(!openModal);
        setCheckFunction("edit");
        setGetFGTTestSingle(transferData);
      } catch (error: any) {
        console.log(error);
      }
    }
  };

  return (
    <div>
      <div className="w-full flex flex-col gap-2">
        {isLoading ? (
          <div className="relative h-[300px]">
            <LoadingData />
          </div>
        ) : data.length === 0 ? (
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
            {data.map((item: IFGTForm, index: number) => (
              <div
                key={index}
                className="block w-full overflow-x-auto p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
              >
                <div className="flex flex-row justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{item.Test_Type}</h3>
                    <h4>Method: {item.Method}</h4>
                    <h4>Product Level: {item.Product_Level}</h4>
                  </div>
                  <div>
                    <button
                      className="inline-flex gap-2 items-center px-2 py-1 me-2 text-sm font-medium text-yellow-800 bg-yellow-100 rounded-sm dark:bg-yellow-900 dark:text-yellow-300"
                      onClick={() => onEditFGTTest(item.ID_Test_Type)}
                    >
                      <MdModeEdit />
                      Edit
                    </button>
                    <button
                      className="inline-flex gap-2 items-center px-2 py-1 me-2 text-sm font-medium text-red-800 bg-red-100 rounded-sm dark:bg-red-900 dark:text-red-300"
                      onClick={() => onRemoveFGTTest(item.ID_Test_Type)}
                    >
                      <IoMdTrash /> Remove
                    </button>
                  </div>
                </div>

                <table className="w-full text-left table-auto min-w-max mt-3">
                  <thead className="bg-[#2761e2] text-white">
                    <tr>
                      {item.Method_List.map(
                        (itemMethodName, indexMethodName: number) => (
                          <th
                            className="p-4 border border-blue-gray-100 bg-blue-gray-50"
                            key={indexMethodName}
                          >
                            <p className="block font-sans text-sm antialiased font-normal leading-none text-blue-gray-900 opacity-70">
                              {itemMethodName.Method_Name}
                            </p>
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      {item.Method_List.map(
                        (itemFootDirection, indexFootDirection: number) => (
                          <td
                            className="p-4 border border-blue-gray-50"
                            key={indexFootDirection}
                          >
                            <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                              {itemFootDirection.Foot_Direction}
                            </p>
                          </td>
                        )
                      )}
                    </tr>
                    <tr>
                      {item.Method_List.map(
                        (itemQuantity, indexQuantity: number) => (
                          <td
                            className="p-4 border border-blue-gray-50"
                            key={indexQuantity}
                          >
                            <p className="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">
                              {itemQuantity.Quantity}
                            </p>
                          </td>
                        )
                      )}
                    </tr>
                  </tbody>
                </table>
              </div>
            ))}
            <Pagination
              page={page}
              setPage={setPage as any}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default CardData;
