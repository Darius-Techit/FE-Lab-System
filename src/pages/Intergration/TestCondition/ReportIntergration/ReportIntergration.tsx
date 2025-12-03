import React, { useState } from "react";

import Card from "../../../../components/common/Card";
import TableUploadStatus from "./components/Table/TableUploadStatus";
import {
  TABLE_HEAD_UPLOAD_STATUS_1,
  TABLE_HEAD_UPLOAD_STATUS_2,
} from "../../../../interface/UploadStatus";
import Typography from "../../../../components/common/Typography";

const ReportIntergration = () => {
  const [materialInfoData, setMaterialInfoData] = useState([]);
  const [page, setPage] = useState({ pages: 1, pageSize: 50, total: null });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [getChooseRow, setGetChooseRow] = useState({});

  const [activeSort, setActiveSort] = useState({
    sortField: TABLE_HEAD_UPLOAD_STATUS_1[0].state,
    sortOrder: "asc",
  });
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div>
      <Card>
        <Typography
          name={"REPORT INTERGRATION"}
          className={
            "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
          }
        />

        <div className="mt-5">
          <div className="relative">
            <TableUploadStatus
              header1={TABLE_HEAD_UPLOAD_STATUS_1}
              header2={TABLE_HEAD_UPLOAD_STATUS_2}
              data={materialInfoData}
              page={page}
              setPage={setPage as any}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              getChooseRow={setGetChooseRow}
              activeSort={activeSort}
              setActiveSort={setActiveSort}
              isLoading={isLoading}
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ReportIntergration;
