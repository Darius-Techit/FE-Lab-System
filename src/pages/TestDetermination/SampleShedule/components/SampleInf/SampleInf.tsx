import { useState } from "react";
import SearchInf from "./components/SearchInf";
import Model from "./components/Model/Model";
import RegisterTest from "./components/RegisterTest/RegisterTest";
import { ISampleInf, TABLE_HEAD } from "../../../../../interface/SampleShedule";
import TableScroll from "../../../../../components/Table/TableScroll";

const SampleInf = () => {
  const [sampleInfoData, setSampleInfoData] = useState<any[]>([]);
  const [page, setPage] = useState<number>(1);
  const [getChooseRow, setGetChooseRow] = useState({});
  const [openModalModel, setOpenModalModel] = useState(false);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD[0].state,
    sortOrder: "desc",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [searchForRegisterTest, setSearchForRegisterTest] = useState({
    Model_ID: "",
    Season: "",
    BR_Date: "",
    Article: "",
    Category: "",
    Product_Level: "",
    Dev_Type: "",
    Hide_LookSee: true,
    Hide_Transfer: true,
    Hide_Dropped: true,
  });

  return (
    <>
      <SearchInf
        page={page}
        sampleInfoData={sampleInfoData as any}
        setSampleInfoData={setSampleInfoData as any}
        setPage={setPage as any}
        activeSort={activeSort}
        setIsLoading={setIsLoading}
        searchForRegisterTest={searchForRegisterTest}
        setSearchForRegisterTest={setSearchForRegisterTest}
      />
      <div className="mt-5">
        <div className="relative">
          <TableScroll
            header={TABLE_HEAD}
            data={sampleInfoData}
            page={page}
            setPage={setPage as any}
            getChooseRow={setGetChooseRow}
            activeSort={activeSort}
            setActiveSort={setActiveSort}
            isLoading={isLoading}
            setOpenModalRow={setOpenModalModel}
          />

          {/* Model */}
          {openModalModel && (
            <Model
              openModal={openModalModel}
              setOpenModal={setOpenModalModel}
              data={getChooseRow as ISampleInf}
            />
          )}
        </div>

        <div className="mb-10">
          <RegisterTest
            searchForRegisterTest={searchForRegisterTest}
            data={getChooseRow as ISampleInf}
            setSearchForRegisterTest={setSearchForRegisterTest}
          />
        </div>
      </div>
    </>
  );
};

export default SampleInf;
