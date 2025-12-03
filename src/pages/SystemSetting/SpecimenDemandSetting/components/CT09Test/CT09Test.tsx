import { useState } from "react";
import Search from "./components/Search";
import CardData from "./components/CardData";
import { ICT09Form } from "../../../../../interface/CT09Form";
import Form from "./components/Form";

const CT09Test = () => {
  const [ct09TestData, setCT09TestData] = useState<ICT09Form | any>([]);
  const [page, setPage] = useState({ pages: 1, pageSize: 6, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [checkFunction, setCheckFunction] = useState<string | null>(null);
  const [getCT09TestSingle, setGetCT09TestSingle] = useState<ICT09Form | any>();
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div>
      <Search
        setCT09TestData={setCT09TestData}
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
        data={ct09TestData}
        page={page}
        setPage={setPage as any}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setRefreshKey={setRefreshKey}
        openModal={openModal}
        setOpenModal={setOpenModal}
        setCheckFunction={setCheckFunction}
        setGetCT09TestSingle={setGetCT09TestSingle}
        isLoading={isLoading}
      />

      {openModal && (
        <Form
          data={getCT09TestSingle}
          setRefreshKey={setRefreshKey}
          openModal={openModal}
          setOpenModal={setOpenModal}
          checkFunction={checkFunction}
        />
      )}
    </div>
  );
};

export default CT09Test;
