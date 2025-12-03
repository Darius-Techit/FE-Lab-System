import Input from "../../../../../../../../../../components/common/Input";
import {
  getNameCMA,
  IRegisterTestCMA,
} from "../../../../../../../../../../interface/CMATestResult";
import { ConvertDate } from "../../../../../../../../../../utils/helper/convert";

type Props = {
  statusEdit: boolean;
  getRegisterTestCMAData: IRegisterTestCMA;
  setGetRegisterTestCMAData: (item: IRegisterTestCMA) => void;
};

const FormCMA = ({
  statusEdit,
  getRegisterTestCMAData,
  setGetRegisterTestCMAData,
}: Props) => {
  const onChangeDateReportFinishedDate = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const reportFinishedDate = e.target.value;

    setGetRegisterTestCMAData({
      ...getRegisterTestCMAData,
      Report_Finished_Date: reportFinishedDate,
    });
  };

  const onChangeTester = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const tester = e.target.value;

    setGetRegisterTestCMAData({
      ...getRegisterTestCMAData,
      Tester: tester,
    });
  };

  const onChangeComment = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const comment = e.target.value;

    setGetRegisterTestCMAData({
      ...getRegisterTestCMAData,
      Comment: comment,
    });
  };
  return (
    <>
      <div className="grid grid-cols-2 gap-1 mt-3">
        <div className="flex items-center gap-2">
          <Input
            label="Model Name"
            type="text"
            name="Model_Name"
            value={getRegisterTestCMAData.Model_Name}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="CMA product standard code"
            type="text"
            name="CMA_Product_Standard_Code"
            value={getNameCMA(getRegisterTestCMAData.Code)}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Article Name"
            type="text"
            name="Article"
            value={getRegisterTestCMAData.Article}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Category"
            type="text"
            name="Category"
            value={getRegisterTestCMAData.Category}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Season"
            type="text"
            name="Season"
            value={getRegisterTestCMAData.Season}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Intended Use"
            type="text"
            name="Intended_Use"
            value={getRegisterTestCMAData.Product_Level}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Stage"
            type="text"
            name="Stage"
            value={getRegisterTestCMAData.Stage}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Size"
            type="text"
            name="Size"
            value={getRegisterTestCMAData.Size}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Production Line"
            type="text"
            name="Production_Line"
            value={getRegisterTestCMAData.Production_Line}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Received Date"
            type="text"
            name="Received_Date"
            value={ConvertDate(getRegisterTestCMAData.Lab_Receive_Date)}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Production Month"
            type="text"
            name="Production_Month"
            value={getRegisterTestCMAData.Production_Month}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Report Finished Date"
            type="text"
            name="Report_Finished_Date"
            value={getRegisterTestCMAData.Report_Finished_Date}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
            onChange={(e: any) => onChangeDateReportFinishedDate(e)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="PO Number"
            type="text"
            name="PO_Number"
            value={getRegisterTestCMAData.PO_Number}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Tester"
            type="text"
            name="Tester"
            value={getRegisterTestCMAData.Tester}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={statusEdit ? false : true}
            onChange={(e: any) => onChangeTester(e)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Lab Number"
            type="text"
            name="Lab_Number"
            value={getRegisterTestCMAData.Lab_No}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Lab-Sign 1"
            type="text"
            name="Date_Lab_Sign1"
            value={getRegisterTestCMAData.Date_Lab_Sign1}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Final Status"
            type="text"
            name="Final_Status"
            value={getRegisterTestCMAData.Final_Status}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div className="flex items-center gap-2">
          <Input
            label="Lab-Sign 2"
            type="text"
            name="Date_Lab_Sign2"
            value={getRegisterTestCMAData.Date_Lab_Sign2}
            customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
            classNameLabel="text-black !text-[12px] w-28"
            readonly={true}
          />
        </div>
        <div>
          <span className="text-black font-bold">Comment:</span>
        </div>
      </div>
      <div>
        <textarea
          name="Comment"
          className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
          value={
            getRegisterTestCMAData.Comment ? getRegisterTestCMAData.Comment : ""
          }
          rows={2}
          onChange={(e: any) => onChangeComment(e)}
          readOnly={statusEdit ? false : true}
        />
      </div>
    </>
  );
};

export default FormCMA;
