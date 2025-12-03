import Card from "../../../components/common/Card";
import Typography from "../../../components/common/Typography";
import MaterialInf from "./components/MaterialInf/MaterialInf";
import MaterialDetail from "./components/MaterialDetail/MaterialDetail";
import { useState } from "react";
import Tabs from "../../../components/common/Tabs";

const MaterialSchedule = () => {
  const typeTabs = [
    {
      display: "Decision",
      state: "decisiom",
      component: <MaterialDetail />,
    },
    {
      display: "History Record",
      state: "history",
      component: <MaterialDetail />,
    },
  ];
  const [typeChoose, setTypeChoose] = useState(typeTabs[0].state);

  return (
    <Card>
      <Typography
        name={"Material Schedule"}
        className={"text-2xl font-bold subpixel-antialiased mb-5"}
      />
      <MaterialInf />
      <Tabs data={typeTabs} active={typeChoose} setActive={setTypeChoose} />
      {typeTabs.map((item, index) => (
        <div key={index}>{item.state === typeChoose && item.component}</div>
      ))}
    </Card>
  );
};

export default MaterialSchedule;
