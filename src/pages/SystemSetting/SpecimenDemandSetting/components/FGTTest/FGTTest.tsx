import { useState } from "react";
import Form from "./components/Form";

import { IFGTForm } from "../../../../../interface/FGTForm";
import CardData from "./components/CardData";
import Search from "./components/Search";

const FGTTest = () => {
  const [fgtTestData, setFGTTestData] = useState<IFGTForm | any>([]);
  const [page, setPage] = useState({ pages: 1, pageSize: 5, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [checkFunction, setCheckFunction] = useState<string | null>(null);
  const [getFGTTestSingle, setGetFGTTestSingle] = useState<IFGTForm | any>();
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div>
      <Search
        setFGTTestData={setFGTTestData}
        page={page}
        setPage={setPage as any}
        setCurrentPage={setCurrentPage}
        setCheckFunction={setCheckFunction}
        currentPage={currentPage}
        refreshKey={refreshKey}
        openModal={openModal}
        setOpenModal={setOpenModal}
        setIsLoading={setIsLoading}
      />

      <CardData
        data={fgtTestData}
        setPage={setPage as any}
        page={page}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setRefreshKey={setRefreshKey}
        openModal={openModal}
        setOpenModal={setOpenModal}
        setCheckFunction={setCheckFunction}
        setGetFGTTestSingle={setGetFGTTestSingle}
        isLoading={isLoading}
      />

      {openModal && (
        <Form
          data={getFGTTestSingle}
          setRefreshKey={setRefreshKey}
          openModal={openModal}
          setOpenModal={setOpenModal}
          checkFunction={checkFunction}
        />
      )}
    </div>
  );
};

export default FGTTest;
