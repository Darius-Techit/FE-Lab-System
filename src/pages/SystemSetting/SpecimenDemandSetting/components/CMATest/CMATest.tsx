import { useState } from "react";
import CardData from "./components/CardData";
import Search from "./components/Search";
import { ICMAForm } from "../../../../../interface/CMAForm";
import Form from "./components/Form";

const CMATest = () => {
  const [cmaTestData, setCMATestData] = useState<ICMAForm | any>([]);
  const [page, setPage] = useState({ pages: 1, pageSize: 6, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [checkFunction, setCheckFunction] = useState<string | null>(null);
  const [getCMATestSingle, setGetCMATestSingle] = useState<ICMAForm | any>();
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div>
      <Search
        setCMATestData={setCMATestData}
        page={page}
        setPage={setPage as any}
        setCheckFunction={setCheckFunction}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        refreshKey={refreshKey}
        openModal={openModal}
        setOpenModal={setOpenModal}
        setIsLoading={setIsLoading}
      />
      <CardData
        data={cmaTestData}
        page={page}
        setPage={setPage as any}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setRefreshKey={setRefreshKey}
        openModal={openModal}
        setOpenModal={setOpenModal}
        setCheckFunction={setCheckFunction}
        setGetCMATestSingle={setGetCMATestSingle}
        isLoading={isLoading}
      />

      {openModal && (
        <Form
          data={getCMATestSingle}
          setRefreshKey={setRefreshKey}
          openModal={openModal}
          setOpenModal={setOpenModal}
          checkFunction={checkFunction}
        />
      )}
    </div>
  );
};

export default CMATest;
