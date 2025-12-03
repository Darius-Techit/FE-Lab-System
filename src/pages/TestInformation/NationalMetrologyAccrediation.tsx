import { useState } from "react";

import Card from "../../components/common/Card";
import Typography from "../../components/common/Typography";

import { NATIONAL_METROLOGY_ACCREDIATION } from "../../utils/contanst/NationalMetrologyAccrediation";
import Tabs from "../../components/common/Tabs";

const NationalMetrologyAccrediation = () => {
  const [chooseTab, setChooseTab] = useState(
    NATIONAL_METROLOGY_ACCREDIATION[0].state
  );

  return (
    <Card>
      <Typography
        name={"National Metrology Accrediation"}
        className={
          "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
        }
      />

      <Tabs
        customClassNameTabs={"sm:!p-1"}
        data={NATIONAL_METROLOGY_ACCREDIATION}
        active={chooseTab}
        setActive={setChooseTab}
      />

      {NATIONAL_METROLOGY_ACCREDIATION.map((item, index) => (
        <div key={index}>{item.state === chooseTab && item.component}</div>
      ))}
    </Card>
  );
};

export default NationalMetrologyAccrediation;
