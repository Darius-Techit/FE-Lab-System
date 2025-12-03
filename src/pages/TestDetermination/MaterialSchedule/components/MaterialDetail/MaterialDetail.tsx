import { useState } from "react";

import SearchInf from "./components/SearchInf";
import Form from "./components/Form";
import {
  TABLE_HEAD_DETAIL_1,
  TABLE_HEAD_DETAIL_2,
} from "../../../../../interface/Material";
import TableMaterialDetail from "./components/Table/TableMaterialDetail";

const MaterialDetail = () => {
  const [materialInfoData, setMaterialInfoData] = useState([]);
  const [page, setPage] = useState({ pages: 1, pageSize: 50, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [getChooseRow, setGetChooseRow] = useState({});
  const [checkFunction, setCheckFunction] = useState<string | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD_DETAIL_1[0].state,
    sortOrder: "asc",
  });

  const [isLoading, setIsLoading] = useState(false);
  return (
    <>
      {/* <SearchInf
        page={page}
        setMaterialInfoData={setMaterialInfoData as any}
        setPage={setPage as any}
        currentPage={currentPage}
        activeSort={activeSort}
        setIsLoading={setIsLoading}
        openModal={openModal}
        setOpenModal={setOpenModal}
        setCheckFunction={setCheckFunction}
      /> */}
      <div className="mt-3">
        <div className="relative">
          <TableMaterialDetail
            header1={TABLE_HEAD_DETAIL_1}
            header2={TABLE_HEAD_DETAIL_2}
            data={materialInfoData}
            page={page}
            setPage={setPage as any}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            getChooseRow={setGetChooseRow}
            activeSort={activeSort}
            setActiveSort={setActiveSort}
            isLoading={isLoading}
            // setOpenModalRow={setOpenModalModel}
          />
        </div>
      </div>
      {openModal && (
        <Form
          openModal={openModal}
          setOpenModal={setOpenModal}
          checkFunction={checkFunction}
        />
      )}
    </>
  );
};

export default MaterialDetail;
