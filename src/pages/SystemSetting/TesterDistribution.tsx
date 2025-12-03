import { useEffect, useState } from "react";

import Card from "../../components/common/Card";
import Typography from "../../components/common/Typography";
import TesterDistributionSearch from "../../components/SystemSetting/TesterDistribution/TesterDistributionSearch";
import { ITesterDistribution } from "../../utils/interface/TesterDistribution";
import {
  TESTER_DISTRIBUTION_ACTIVE_SORT,
  TESTER_DISTRIBUTION_TABLE,
} from "../../utils/contanst/TesterDistribution";
import TesterDistributionTable from "../../components/SystemSetting/TesterDistribution/TesterDistributionTable";
import TesterDistributionForm from "../../components/SystemSetting/TesterDistribution/TesterDistributionForm";

const TesterDistribution = () => {
  const [machineTypeData, setMachineTypeData] = useState<ITesterDistribution[]>(
    []
  );
  const [page, setPage] = useState(1);
  const [getChooseRow, setGetChooseRow] = useState<ITesterDistribution | any>(
    {}
  );
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSort, setActiveSort] = useState(TESTER_DISTRIBUTION_ACTIVE_SORT);
  const [clickColumn, setClickColumn] = useState<string>("");
  const [openModalTester, setOpenModalTester] = useState<boolean>(false);

  // ACTION
  useEffect(() => {
    if (getChooseRow && Object.keys(getChooseRow).length !== 0) {
      switch (clickColumn) {
        case "Tester":
          onClickTester(getChooseRow);
          break;
        default:
          break;
      }
    }
  }, [clickColumn, getChooseRow]);

  const onClickTester = (getChooseRow: ITesterDistribution) => {
    if (getChooseRow && Object.keys(getChooseRow).length !== 0) {
      setOpenModalTester(!openModalTester);
    }
  };
  // ACTION

  return (
    <div>
      <Card>
        <Typography
          name={"Tester Distribution"}
          className={
            "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
          }
        />

        <TesterDistributionSearch
          page={page}
          setMachineTypeData={setMachineTypeData as any}
          setPage={setPage as any}
          activeSort={activeSort}
          setIsLoading={setIsLoading}
          refreshKey={refreshKey}
        />

        <TesterDistributionTable
          header={TESTER_DISTRIBUTION_TABLE}
          activeSort={activeSort}
          setActiveSort={setActiveSort}
          setGetChooseRow={setGetChooseRow}
          isLoading={isLoading}
          page={page}
          setPage={setPage as any}
          data={machineTypeData}
          setClickColumn={setClickColumn}
        />
      </Card>

      <TesterDistributionForm
        modal={openModalTester}
        setModal={setOpenModalTester}
        data={getChooseRow}
        setRefreshKey={setRefreshKey}
      />
    </div>
  );
};

export default TesterDistribution;
