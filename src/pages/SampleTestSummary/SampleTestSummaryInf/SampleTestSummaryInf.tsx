import { useState } from "react";
import TableScroll from "./components/Table/TableScroll";
import {
  ISampleTestSummary,
  TABLE_HEAD1,
  TABLE_HEAD2,
  TABLE_HEAD3,
} from "../../../interface/SampleTestSummary";
import SearchInfo from "./components/SearchInfo";
import Pending from "./components/Pending/Pending";
import UnderTesting from "./components/UnderTesting/UnderTesting";
import Fail from "./components/Fail/Fail";

const SampleTestSummaryInf = () => {
  const [sampleTestSummaryData, setSampleTestSummaryData] = useState<
    ISampleTestSummary[]
  >([]);
  const [getChooseRow, setGetChooseRow] = useState<ISampleTestSummary | any>(
    {}
  );
  const [page, setPage] = useState<number>(1);

  const [getNameColumn, setGetNameColumn] = useState("");
  const [activeRow, setActiveRow] = useState<null | number | undefined>(null);
  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD1[0].state,
    sortOrder: "asc",
  });

  const [isLoading, setIsLoading] = useState(false);
  return (
    <>
      <SearchInfo
        page={page}
        setSampleTestSummaryData={setSampleTestSummaryData}
        activeSort={activeSort}
        setIsLoading={setIsLoading}
        setPage={setPage as any}
      />
      <div className="mt-5">
        <div className="relative">
          <TableScroll
            header1={TABLE_HEAD1}
            header2={TABLE_HEAD2}
            header3={TABLE_HEAD3}
            getChooseRow={setGetChooseRow}
            sampleTestSummaryData={sampleTestSummaryData as any}
            activeSort={activeSort}
            setActiveSort={setActiveSort}
            setGetNameColumn={setGetNameColumn}
            activeRow={activeRow}
            setActiveRow={setActiveRow}
            page={page}
            setPage={setPage}
            isLoading={isLoading}
          />
        </div>
      </div>

      <Pending
        getChooseRow={getChooseRow}
        getNameColumn={getNameColumn}
        setGetNameColumn={setGetNameColumn}
      />

      <UnderTesting
        getChooseRow={getChooseRow}
        getNameColumn={getNameColumn}
        setGetNameColumn={setGetNameColumn}
      />

      <Fail
        getChooseRow={getChooseRow}
        getNameColumn={getNameColumn}
        setGetNameColumn={setGetNameColumn}
      />
    </>
  );
};

export default SampleTestSummaryInf;
