import Card from "../../../components/common/Card";
import Typography from "../../../components/common/Typography";
import SampleInf from "./components/SampleInf/SampleInf";

const SampleShedule = () => {
  return (
    <div>
      <Card>
        <Typography
          name={"Finished Good"}
          className={
            "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
          }
        />
        <SampleInf />
      </Card>
    </div>
  );
};

export default SampleShedule;
