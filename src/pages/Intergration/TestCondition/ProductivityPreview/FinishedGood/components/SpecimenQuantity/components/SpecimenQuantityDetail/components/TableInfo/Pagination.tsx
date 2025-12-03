import { useEffect, useState } from "react";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { MdOutlineKeyboardDoubleArrowLeft } from "react-icons/md";
import { pageSizeInitial } from "../../../../../../../../../../../interface/Page";

type Props = {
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

const Pagination = ({ page, setPage, setCurrentPage }: Props) => {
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
    setCurrentPage(enterPage);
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
          {pageSizeInitial.map((item, index) => (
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
              className="text-white bg-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium px-5 py-2.5 text-center transition-all duration-300 ease-in-out hover:bg-blue-300 mx-2"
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

export default Pagination;
