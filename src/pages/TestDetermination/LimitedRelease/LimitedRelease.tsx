import { useState } from "react";
import Card from "../../../components/common/Card";
import Tabs from "../../../components/common/Tabs";
import Typography from "../../../components/common/Typography";
import Analysis from "./Analysis/Analysis";
import LRTracking from "./LRTracking/LRTracking";
import InternalLR from "./OfficialInternalLR/InternalLR";
import OfficialLR from "./OfficialInternalLR/OfficialLR";
import CMARiskyList from "./CMARiskyList/CMARiskyList";
import FactoryDisclaimer from "./FactoryDisclaimer/FactoryDisclaimer";

const LimitedRelease = () => {
  const typeTabs = [
    {
      display: "Official LR",
      state: "officialLR",
      component: OfficialLR,
    },
    {
      display: "Internal LR",
      state: "internalLR",
      component: InternalLR,
    },
    {
      display: "CMA Risky List",
      state: "CMARiskyList",
      component: CMARiskyList,
    },
    {
      display: "Factory Disclaimer",
      state: "FactoryDisclaimer",
      component: FactoryDisclaimer,
    },
    {
      display: "LR Tracking",
      state: "LRtracking",
      component: LRTracking,
    },
    {
      display: "Analysis",
      state: "analysis",
      component: Analysis,
    },
  ];
  const [typeChoose, setTypeChoose] = useState(typeTabs[0].state);

  return (
    <div>
      <Card>
        <Typography
          name={"Limited Release"}
          className={
            "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
          }
        />
        <Tabs
          customClassNameTabs={"sm:!p-1"}
          data={typeTabs}
          active={typeChoose}
          setActive={setTypeChoose}
        />
        {typeTabs.map((item, index) => {
          const Components = item.component;
          return (
            <div key={index}>
              {item.state === typeChoose && (
                <Components tabName={item.display} />
              )}
            </div>
          );
        })}
      </Card>
    </div>
  );
};

export default LimitedRelease;
