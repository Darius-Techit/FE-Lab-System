import { useState } from "react";
import Card from "../../components/common/Card";
import Tabs from "../../components/common/Tabs";
import Typography from "../../components/common/Typography";
import CMATest from "./SpecimenDemandSetting/components/CMATest/CMATest";
import CT09Test from "./SpecimenDemandSetting/components/CT09Test/CT09Test";
import FGTTest from "./SpecimenDemandSetting/components/FGTTest/FGTTest";

const SpecimenDemandSetting = () => {
  const typeTabs = [
    {
      display: "FGT Test",
      state: "fgt",
      component: <FGTTest />,
    },
    {
      display: "CT-09 Test",
      state: "ct-09",
      component: <CT09Test />,
    },
    {
      display: "CMA Test",
      state: "cma",
      component: <CMATest />,
    },
  ];
  const [typeChoose, setTypeChoose] = useState(typeTabs[0].state);

  return (
    <div>
      <Card>
        <Typography
          name={"Specimen Demand Setting"}
          className={
            "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
          }
        />
        <Tabs data={typeTabs} active={typeChoose} setActive={setTypeChoose} />
        {typeTabs.map((item, index) => (
          <div key={index}>{item.state === typeChoose && item.component}</div>
        ))}
      </Card>
    </div>
  );
};

export default SpecimenDemandSetting;
