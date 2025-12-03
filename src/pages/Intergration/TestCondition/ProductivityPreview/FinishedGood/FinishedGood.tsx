import { useState } from "react";

import TestPerformanceOverview from "./TestPerformanceOverview/TestPerformanceOverview";
import SampleReceiptStatus from "./SampleReceiptStatus/SampleReceiptStatus";
import TabCustoms from "../../../../../components/common/TabCustoms";

const MachineStatusFinishedGood = () => {
  const typeTabs = [
    {
      display: "SAMPLE RECEIPT STATUS",
      state: "sample-receipt",
      component: <SampleReceiptStatus />,
    },
    {
      display: "TEST PERFORMANCE OVERVIEW",
      state: "test-performance",
      component: <TestPerformanceOverview />,
    },
  ];

  const [typeChoose, setTypeChoose] = useState(typeTabs[0].state);

  return (
    <div>
      <TabCustoms
        customClassNameTabs={"sm:!p-1 !rounded-none"}
        data={typeTabs}
        active={typeChoose}
        setActive={setTypeChoose}
      />
      {typeTabs.map((item, index) => (
        <div key={index}>{item.state === typeChoose && item.component}</div>
      ))}
    </div>
  );
};

export default MachineStatusFinishedGood;
