import Card from "../../components/common/Card";
import Typography from "../../components/common/Typography";
import SampleTestSummaryInf from "./SampleTestSummaryInf/SampleTestSummaryInf";

const SampleTestSummary = () => {
  return (
    <div>
      <Card>
        <Typography
          name={"SAMPLE TEST SUMMARY"}
          className={
            "text-2xl font-bold subpixel-antialiased tracking-wider mb-5"
          }
        />
        <SampleTestSummaryInf />
      </Card>
    </div>
  );
};

export default SampleTestSummary;
