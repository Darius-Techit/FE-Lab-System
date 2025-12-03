import { useState } from "react";
import Card from "../../../../components/common/Card";
import Typography from "../../../../components/common/Typography";
import Tabs from "../../../../components/common/Tabs";
import FinishedGood from "./FinishedGood/FinishedGood";
import Material from "./Material/Material";

const TestAssignment = () => {
  const typeTabs = [
    {
      display: "Finished Good",
      state: "finished-good",
      component: <FinishedGood />,
    },
    {
      display: "Material",
      state: "material",
      component: <Material />,
    },
  ];

  const [typeChoose, setTypeChoose] = useState(typeTabs[0].state);
  return (
    <div>
      <Card>
        <Typography
          name={"TEST ASSIGNMENT"}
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
        {typeTabs.map((item, index) => (
          <div key={index}>{item.state === typeChoose && item.component}</div>
        ))}
      </Card>
    </div>
  );
};

export default TestAssignment;
