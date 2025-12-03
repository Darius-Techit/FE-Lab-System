import { FaFileArrowUp } from "react-icons/fa6";
import {
  checkcommentGBT241522018,
  commentGBT241522018,
  extra10RequirementResultGBT241522018,
  extra20RequirementResultGBT241522018,
  ICMATestResult,
  ICMATestResultChild,
  standardStatusResultGBT241522018,
} from "../../../../../../../../../../interface/CMATestResult";

type Props = {
  statusEdit: boolean;
  getTestResultCMAData: ICMATestResult[];
  setGetTestResultCMAData: (item: ICMATestResult[] | any) => void;
  setGetMethodDataCMA: (data: ICMATestResult) => void;
  openModalShowAttachmentCMA: boolean;
  setOpenModalShowAttachmentCMA: (open: boolean) => void;
  getHighLightCMAData: any;
};

const GBT241522018 = ({
  statusEdit,
  getTestResultCMAData,
  setGetTestResultCMAData,
  setGetMethodDataCMA,
  setOpenModalShowAttachmentCMA,
  getHighLightCMAData,
}: Props) => {
  const onChangeInputResult = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: ICMATestResultChild
  ) => {
    const result = e.target.value.toUpperCase();
    setGetTestResultCMAData((prev: ICMATestResult[]) =>
      prev.map((itemCMA: ICMATestResult) =>
        itemCMA.ID_Code === item.ID_Code &&
        itemCMA.Code === item.Code &&
        itemCMA.Number === item.Number
          ? {
              ...itemCMA,
              Test_Result_Child: itemCMA.Test_Result_Child.map(
                (child: ICMATestResultChild) =>
                  child.Number_Report === item.Number_Report
                    ? {
                        ...child,
                        Result: result,
                        Standard_Requirement_Result:
                          standardStatusResultGBT241522018(
                            item.Code,
                            item.ID_Code,
                            item.Foot,
                            result
                          ),
                        Extra_10_Requirement_Result:
                          extra10RequirementResultGBT241522018(
                            item.Code,
                            item.ID_Code,
                            item.Foot,
                            result
                          ),
                        Extra_20_Requirement_Result:
                          extra20RequirementResultGBT241522018(
                            item.Code,
                            item.ID_Code,
                            item.Foot,
                            result
                          ),
                      }
                    : child
              ),
            }
          : itemCMA
      )
    );
  };

  const onChangeSelectEvaluation = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: ICMATestResultChild
  ) => {
    const newValue = e.target.value;
    setGetTestResultCMAData((prev: any) =>
      prev.map((itemCMA: ICMATestResult) =>
        itemCMA.ID_Code === item.ID_Code &&
        itemCMA.Code === item.Code &&
        itemCMA.Number === item.Number
          ? {
              ...itemCMA,
              Test_Result_Child: itemCMA.Test_Result_Child.map(
                (child: ICMATestResultChild) =>
                  child.Number_Report === item.Number_Report
                    ? {
                        ...child,
                        Evaluation: newValue,
                      }
                    : child
              ),
            }
          : itemCMA
      )
    );
  };

  const onChangeInputComment = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: ICMATestResultChild
  ) => {
    const newValue = e.target.value;
    setGetTestResultCMAData((prev: any) =>
      prev.map((itemCMA: ICMATestResult) =>
        itemCMA.ID_Code === item.ID_Code &&
        itemCMA.Code === item.Code &&
        itemCMA.Number === item.Number
          ? {
              ...itemCMA,
              Test_Result_Child: itemCMA.Test_Result_Child.map(
                (child: ICMATestResultChild) =>
                  child.Number_Report === item.Number_Report
                    ? {
                        ...child,
                        Comment: newValue,
                      }
                    : child
              ),
            }
          : itemCMA
      )
    );
  };

  //Manual
  const onChangeInputResultManual = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: ICMATestResultChild
  ) => {
    const result = e.target.value.toUpperCase();

    setGetTestResultCMAData((prev: ICMATestResult[]) =>
      prev.map((itemCMA: ICMATestResult) =>
        itemCMA.ID_Code === item.ID_Code &&
        itemCMA.Code === item.Code &&
        itemCMA.Number === item.Number
          ? {
              ...itemCMA,
              Test_Result_Child: itemCMA.Test_Result_Child.map(
                (child: ICMATestResultChild) =>
                  child.Number_Report === item.Number_Report
                    ? {
                        ...child,
                        Result: result,
                      }
                    : child
              ),
            }
          : itemCMA
      )
    );
  };

  const onChangeSelectStandardStatus = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: ICMATestResultChild
  ) => {
    const result = e.target.value;

    setGetTestResultCMAData((prev: ICMATestResult[]) =>
      prev.map((itemCMA: ICMATestResult) =>
        itemCMA.ID_Code === item.ID_Code &&
        itemCMA.Code === item.Code &&
        itemCMA.Number === item.Number
          ? {
              ...itemCMA,
              Test_Result_Child: itemCMA.Test_Result_Child.map(
                (child: ICMATestResultChild) =>
                  child.Number_Report === item.Number_Report
                    ? {
                        ...child,
                        Standard_Requirement_Result: result,
                      }
                    : child
              ),
            }
          : itemCMA
      )
    );
  };

  const onChangeSelectExtra10 = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: ICMATestResultChild
  ) => {
    const result = e.target.value;

    setGetTestResultCMAData((prev: ICMATestResult[]) =>
      prev.map((itemCMA: ICMATestResult) =>
        itemCMA.ID_Code === item.ID_Code &&
        itemCMA.Code === item.Code &&
        itemCMA.Number === item.Number
          ? {
              ...itemCMA,
              Test_Result_Child: itemCMA.Test_Result_Child.map(
                (child: ICMATestResultChild) =>
                  child.Number_Report === item.Number_Report
                    ? {
                        ...child,
                        Extra_10_Requirement_Result: result,
                      }
                    : child
              ),
            }
          : itemCMA
      )
    );
  };

  const onChangeSelectExtra20 = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    item: ICMATestResultChild
  ) => {
    const result = e.target.value;

    setGetTestResultCMAData((prev: ICMATestResult[]) =>
      prev.map((itemCMA: ICMATestResult) =>
        itemCMA.ID_Code === item.ID_Code &&
        itemCMA.Code === item.Code &&
        itemCMA.Number === item.Number
          ? {
              ...itemCMA,
              Test_Result_Child: itemCMA.Test_Result_Child.map(
                (child: ICMATestResultChild) =>
                  child.Number_Report === item.Number_Report
                    ? {
                        ...child,
                        Extra_20_Requirement_Result: result,
                      }
                    : child
              ),
            }
          : itemCMA
      )
    );
  };

  const showAttachmentFileCMA = (item: any) => {
    setGetMethodDataCMA(item);
    setOpenModalShowAttachmentCMA(true);
  };

  return (
    <div>
      <div className="flex gap-5 items-center mt-2">
        <div className="w-11/12">
          <h4 className="font-bold">{getTestResultCMAData[0]["Name_Code"]}</h4>
        </div>
        <div>
          <div
            className="cursor-pointer"
            onClick={() => showAttachmentFileCMA(getTestResultCMAData[0])}
          >
            <FaFileArrowUp size={32} />
          </div>
        </div>
      </div>
      <table className="w-full text-left table-auto mt-3 px-4">
        <thead className="relative bg-white !text-[#76838f] z-10">
          <th className="w-[11%]">Foot</th>
          <th className="w-[13%]">Standard Requirement</th>
          <th className="w-[13%]">Extra 10% Requirement</th>
          <th className="w-[13%]">Extra 20% Requirement</th>
          <th className="w-[10%]">Result</th>
          <th className="w-[10%]">Standard Status</th>
          <th className="w-[10%]">Extra 10% Status</th>
          <th className="w-[10%]">Extra 20% Status</th>
          <th className="w-[10%]">Comment</th>
        </thead>
        <tbody>
          {getTestResultCMAData[0]["Test_Result_Child"].map((item, index) => {
            const itemFail = getHighLightCMAData.find(
              (x: any) => x.Method_Name === item.Method_Name
            );
            return (
              <>
                <tr
                  className={`${
                    itemFail && item.Lab_No?.includes("RT")
                      ? "bg-[#e1e9ff]"
                      : ""
                  }`}
                  key={index}
                >
                  <td className="align-top">{item.Foot}</td>
                  <td className="align-top">{item.Standard_Requirement}</td>
                  <td className="align-top">{item.Extra_10_Requirement}</td>
                  <td className="align-top">{item.Extra_20_Requirement}</td>
                  <td className="align-top">
                    <input
                      className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      type="text"
                      name="Result"
                      value={item.Result}
                      onChange={(e: any) => onChangeInputResult(e, item)}
                      readOnly={statusEdit ? false : true}
                    />
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Standard_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Standard_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Standard_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Extra_10_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_10_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Extra_10_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Extra_20_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_20_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Extra_20_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-col gap-2">
                      <select
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        name="Evaluation"
                        value={item.Evaluation}
                        onChange={(e: any) => onChangeSelectEvaluation(e, item)}
                        disabled={!statusEdit}
                      >
                        {commentGBT241522018(
                          item.Code,
                          item.ID_Code,
                          item.Number_Report
                        )?.map((item, index) => (
                          <option key={index} value={item.value}>
                            {item.value}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
                {checkcommentGBT241522018(item.Evaluation) && (
                  <tr>
                    <td colSpan={4}></td>
                    <td colSpan={5}>
                      <textarea
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
                        name="Comment"
                        value={item.Comment}
                        onChange={(e: any) => onChangeInputComment(e, item)}
                        readOnly={statusEdit ? false : true}
                      />
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>

      <div className="flex gap-5 items-center mt-2">
        <div className="w-11/12">
          <h4 className="font-bold">{getTestResultCMAData[1]["Name_Code"]}</h4>
          <h4 className="font-bold">{getTestResultCMAData[1]["Note"]}</h4>
        </div>
        <div>
          <div
            className="cursor-pointer"
            onClick={() => showAttachmentFileCMA(getTestResultCMAData[1])}
          >
            <FaFileArrowUp size={32} />
          </div>
        </div>
      </div>
      <table className="w-full text-left table-auto mt-3 px-4">
        <thead className="relative bg-white !text-[#76838f] z-10">
          <th className="w-[11%]">Foot</th>
          <th className="w-[13%]">Standard Requirement</th>
          <th className="w-[13%]">Extra 10% Requirement</th>
          <th className="w-[13%]">Extra 20% Requirement</th>
          <th className="w-[10%]">Result</th>
          <th className="w-[10%]">Standard Status</th>
          <th className="w-[10%]">Extra 10% Status</th>
          <th className="w-[10%]">Extra 20% Status</th>
          <th className="w-[10%]">Comment</th>
        </thead>
        <tbody>
          {getTestResultCMAData[1]["Test_Result_Child"].map((item, index) => {
            const itemFail = getHighLightCMAData.find(
              (x: any) => x.Method_Name === item.Method_Name
            );
            return (
              <>
                <tr
                  className={`${
                    itemFail && item.Lab_No?.includes("RT")
                      ? "bg-[#e1e9ff]"
                      : ""
                  }`}
                  key={index}
                >
                  <td className="align-top">{item.Foot}</td>
                  <td className="align-top">{item.Standard_Requirement}</td>
                  <td className="align-top">{item.Extra_10_Requirement}</td>
                  <td className="align-top">{item.Extra_20_Requirement}</td>
                  <td className="align-top">
                    <input
                      className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      type="text"
                      name="Result"
                      value={item.Result}
                      onChange={(e: any) => onChangeInputResultManual(e, item)}
                      readOnly={statusEdit ? false : true}
                    />
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <select
                        className={`${
                          item.Standard_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Standard_Requirement_Result"
                        disabled={statusEdit ? false : true}
                        value={item.Standard_Requirement_Result}
                        onChange={(e: any) =>
                          onChangeSelectStandardStatus(e, item)
                        }
                      >
                        <option value="" className="text-black"></option>
                        <option value="Pass" className="text-black">
                          Pass
                        </option>
                        <option value="Fail" className="text-black">
                          Fail
                        </option>
                      </select>
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <select
                        className={`${
                          item.Extra_10_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_20_Requirement_Result"
                        disabled={statusEdit ? false : true}
                        value={item.Extra_10_Requirement_Result}
                        onChange={(e: any) => onChangeSelectExtra10(e, item)}
                      >
                        <option value="" className="text-black"></option>
                        <option value="Pass" className="text-black">
                          Pass
                        </option>
                        <option value="Fail" className="text-black">
                          Fail
                        </option>
                      </select>
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <select
                        className={`${
                          item.Extra_20_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_20_Requirement_Result"
                        disabled={statusEdit ? false : true}
                        value={item.Extra_20_Requirement_Result}
                        onChange={(e: any) => onChangeSelectExtra20(e, item)}
                      >
                        <option value="" className="text-black"></option>
                        <option value="Pass" className="text-black">
                          Pass
                        </option>
                        <option value="Fail" className="text-black">
                          Fail
                        </option>
                      </select>
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-col gap-2">
                      <select
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        name="Evaluation"
                        value={item.Evaluation}
                        onChange={(e: any) => onChangeSelectEvaluation(e, item)}
                        disabled={!statusEdit}
                      >
                        {commentGBT241522018(
                          item.Code,
                          item.ID_Code,
                          item.Number_Report
                        )?.map((item, index) => (
                          <option key={index} value={item.value}>
                            {item.value}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
                {checkcommentGBT241522018(item.Evaluation) && (
                  <tr>
                    <td colSpan={4}></td>
                    <td colSpan={5}>
                      <textarea
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
                        name="Comment"
                        value={item.Comment}
                        onChange={(e: any) => onChangeInputComment(e, item)}
                        readOnly={statusEdit ? false : true}
                      />
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>

      <div className="flex gap-5 items-center mt-2">
        <div className="w-11/12">
          <h4 className="font-bold">{getTestResultCMAData[2]["Name_Code"]}</h4>
        </div>
        <div>
          <div
            className="cursor-pointer"
            onClick={() => showAttachmentFileCMA(getTestResultCMAData[2])}
          >
            <FaFileArrowUp size={32} />
          </div>
        </div>
      </div>
      <table className="w-full text-left table-auto mt-3 px-4">
        <thead className="relative bg-white !text-[#76838f] z-10">
          <th className="w-[11%]">Foot</th>
          <th className="w-[13%]">Standard Requirement</th>
          <th className="w-[13%]">Extra 10% Requirement</th>
          <th className="w-[13%]">Extra 20% Requirement</th>
          <th className="w-[10%]">Result</th>
          <th className="w-[10%]">Standard Status</th>
          <th className="w-[10%]">Extra 10% Status</th>
          <th className="w-[10%]">Extra 20% Status</th>
          <th className="w-[10%]">Comment</th>
        </thead>
        <tbody>
          {getTestResultCMAData[2]["Test_Result_Child"].map((item, index) => {
            const itemFail = getHighLightCMAData.find(
              (x: any) => x.Method_Name === item.Method_Name
            );
            return (
              <>
                <tr
                  className={`${
                    itemFail && item.Lab_No?.includes("RT")
                      ? "bg-[#e1e9ff]"
                      : ""
                  }`}
                  key={index}
                >
                  <td className="align-top">{item.Foot}</td>
                  <td className="align-top">{item.Standard_Requirement}</td>
                  <td className="align-top">{item.Extra_10_Requirement}</td>
                  <td className="align-top">{item.Extra_20_Requirement}</td>
                  <td className="align-top">
                    <input
                      className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      type="text"
                      name="Result"
                      value={item.Result}
                      onChange={(e: any) => onChangeInputResult(e, item)}
                      readOnly={statusEdit ? false : true}
                    />
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Standard_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Standard_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Standard_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Extra_10_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_10_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Extra_10_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Extra_20_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_20_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Extra_20_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-col gap-2">
                      <select
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        name="Evaluation"
                        value={item.Evaluation}
                        onChange={(e: any) => onChangeSelectEvaluation(e, item)}
                        disabled={!statusEdit}
                      >
                        {commentGBT241522018(
                          item.Code,
                          item.ID_Code,
                          item.Number_Report
                        )?.map((item, index) => (
                          <option key={index} value={item.value}>
                            {item.value}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
                {checkcommentGBT241522018(item.Evaluation) && (
                  <tr>
                    <td colSpan={4}></td>
                    <td colSpan={5}>
                      <textarea
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
                        name="Comment"
                        value={item.Comment}
                        onChange={(e: any) => onChangeInputComment(e, item)}
                        readOnly={statusEdit ? false : true}
                      />
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>

      <div className="flex gap-5 items-center mt-2">
        <div className="w-11/12">
          <h4 className="font-bold">{getTestResultCMAData[3]["Name_Code"]}</h4>
        </div>
        <div>
          <div
            className="cursor-pointer"
            onClick={() => showAttachmentFileCMA(getTestResultCMAData[3])}
          >
            <FaFileArrowUp size={32} />
          </div>
        </div>
      </div>
      <table className="w-full text-left table-auto mt-3 px-4">
        <thead className="relative bg-white !text-[#76838f] z-10">
          <th className="w-[11%]">Foot</th>
          <th className="w-[13%]">Standard Requirement</th>
          <th className="w-[13%]">Extra 10% Requirement</th>
          <th className="w-[13%]">Extra 20% Requirement</th>
          <th className="w-[10%]">Result</th>
          <th className="w-[10%]">Standard Status</th>
          <th className="w-[10%]">Extra 10% Status</th>
          <th className="w-[10%]">Extra 20% Status</th>
          <th className="w-[10%]">Comment</th>
        </thead>
        <tbody>
          {getTestResultCMAData[3]["Test_Result_Child"].map((item, index) => {
            const itemFail = getHighLightCMAData.find(
              (x: any) => x.Method_Name === item.Method_Name
            );
            return (
              <>
                <tr
                  className={`${
                    itemFail && item.Lab_No?.includes("RT")
                      ? "bg-[#e1e9ff]"
                      : ""
                  }`}
                  key={index}
                >
                  <td className="align-top">{item.Foot}</td>
                  <td className="align-top">{item.Standard_Requirement}</td>
                  <td className="align-top">{item.Extra_10_Requirement}</td>
                  <td className="align-top">{item.Extra_20_Requirement}</td>
                  <td className="align-top">
                    <input
                      className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      type="text"
                      name="Result"
                      value={item.Result}
                      onChange={(e: any) => onChangeInputResult(e, item)}
                      readOnly={statusEdit ? false : true}
                    />
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Standard_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Standard_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Standard_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Extra_10_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_10_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Extra_10_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Extra_20_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_20_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Extra_20_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-col gap-2">
                      <select
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        name="Evaluation"
                        value={item.Evaluation}
                        onChange={(e: any) => onChangeSelectEvaluation(e, item)}
                        disabled={!statusEdit}
                      >
                        {commentGBT241522018(
                          item.Code,
                          item.ID_Code,
                          item.Number_Report
                        )?.map((item, index) => (
                          <option key={index} value={item.value}>
                            {item.value}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
                {checkcommentGBT241522018(item.Evaluation) && (
                  <tr>
                    <td colSpan={4}></td>
                    <td colSpan={5}>
                      <textarea
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
                        name="Comment"
                        value={item.Comment}
                        onChange={(e: any) => onChangeInputComment(e, item)}
                        readOnly={statusEdit ? false : true}
                      />
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>

      <div className="flex gap-5 items-center mt-2">
        <div className="w-11/12">
          <h4 className="font-bold">{getTestResultCMAData[4]["Name_Code"]}</h4>
        </div>
        <div>
          <div
            className="cursor-pointer"
            onClick={() => showAttachmentFileCMA(getTestResultCMAData[4])}
          >
            <FaFileArrowUp size={32} />
          </div>
        </div>
      </div>
      <table className="w-full text-left table-auto mt-3 px-4">
        <thead className="relative bg-white !text-[#76838f] z-10">
          <th className="w-[11%]">Foot</th>
          <th className="w-[13%]">Standard Requirement</th>
          <th className="w-[13%]">Extra 20% Requirement</th>
          <th className="w-[33%]">Result</th>
          <th className="w-[10%]">Standard Status</th>
          <th className="w-[10%]">Extra 20% Status</th>
          <th className="w-[10%]">Comment</th>
        </thead>
        <tbody>
          {getTestResultCMAData[4]["Test_Result_Child"].map((item, index) => {
            const itemFail = getHighLightCMAData.find(
              (x: any) => x.Method_Name === item.Method_Name
            );
            return (
              <>
                <tr
                  className={`${
                    itemFail && item.Lab_No?.includes("RT")
                      ? "bg-[#e1e9ff]"
                      : ""
                  }`}
                  key={index}
                >
                  <td className="align-top">{item.Foot}</td>
                  <td className="align-top">{item.Standard_Requirement}</td>
                  <td className="align-top">{item.Extra_20_Requirement}</td>
                  <td className="align-top">
                    <input
                      className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      type="text"
                      name="Result"
                      value={item.Result}
                      onChange={(e: any) => onChangeInputResultManual(e, item)}
                      readOnly={statusEdit ? false : true}
                    />
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <select
                        className={`${
                          item.Standard_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Standard_Requirement_Result"
                        disabled={statusEdit ? false : true}
                        value={item.Standard_Requirement_Result}
                        onChange={(e: any) =>
                          onChangeSelectStandardStatus(e, item)
                        }
                      >
                        <option value="" className="text-black"></option>
                        <option value="Pass" className="text-black">
                          Pass
                        </option>
                        <option value="Fail" className="text-black">
                          Fail
                        </option>
                      </select>
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <select
                        className={`${
                          item.Extra_20_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_20_Requirement_Result"
                        disabled={statusEdit ? false : true}
                        value={item.Extra_20_Requirement_Result}
                        onChange={(e: any) => onChangeSelectExtra20(e, item)}
                      >
                        <option value="" className="text-black"></option>
                        <option value="Pass" className="text-black">
                          Pass
                        </option>
                        <option value="Fail" className="text-black">
                          Fail
                        </option>
                      </select>
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-col gap-2">
                      <select
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        name="Evaluation"
                        value={item.Evaluation}
                        onChange={(e: any) => onChangeSelectEvaluation(e, item)}
                        disabled={!statusEdit}
                      >
                        {commentGBT241522018(
                          item.Code,
                          item.ID_Code,
                          item.Number_Report
                        )?.map((item, index) => (
                          <option key={index} value={item.value}>
                            {item.value}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
                {checkcommentGBT241522018(item.Evaluation) && (
                  <tr>
                    <td colSpan={4}></td>
                    <td colSpan={5}>
                      <textarea
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
                        name="Comment"
                        value={item.Comment}
                        onChange={(e: any) => onChangeInputComment(e, item)}
                        readOnly={statusEdit ? false : true}
                      />
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>

      <div className="flex gap-5 items-center mt-2">
        <div className="w-11/12">
          <h4 className="font-bold">{getTestResultCMAData[5]["Name_Code"]}</h4>
        </div>
        <div>
          <div
            className="cursor-pointer"
            onClick={() => showAttachmentFileCMA(getTestResultCMAData[5])}
          >
            <FaFileArrowUp size={32} />
          </div>
        </div>
      </div>
      <table className="w-full text-left table-auto mt-3 px-4">
        <thead className="relative bg-white !text-[#76838f] z-10">
          <th className="w-[11%]">Foot</th>
          <th className="w-[13%]">Standard Requirement</th>
          <th className="w-[13%]">Extra 10% Requirement</th>
          <th className="w-[13%]">Extra 20% Requirement</th>
          <th className="w-[10%]">Result</th>
          <th className="w-[10%]">Standard Status</th>
          <th className="w-[10%]">Extra 10% Status</th>
          <th className="w-[10%]">Extra 20% Status</th>
          <th className="w-[10%]">Comment</th>
        </thead>
        <tbody>
          {getTestResultCMAData[5]["Test_Result_Child"].map((item, index) => {
            const itemFail = getHighLightCMAData.find(
              (x: any) => x.Method_Name === item.Method_Name
            );
            return (
              <>
                <tr
                  className={`${
                    itemFail && item.Lab_No?.includes("RT")
                      ? "bg-[#e1e9ff]"
                      : ""
                  }`}
                  key={index}
                >
                  <td className="align-top">{item.Foot}</td>
                  <td className="align-top">{item.Standard_Requirement}</td>
                  <td className="align-top">{item.Extra_10_Requirement}</td>
                  <td className="align-top">{item.Extra_20_Requirement}</td>
                  <td className="align-top">
                    <input
                      className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      type="text"
                      name="Result"
                      value={item.Result}
                      onChange={(e: any) => onChangeInputResult(e, item)}
                      readOnly={statusEdit ? false : true}
                    />
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Standard_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Standard_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Standard_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Extra_10_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_10_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Extra_10_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Extra_20_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_20_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Extra_20_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-col gap-2">
                      <select
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        name="Evaluation"
                        value={item.Evaluation}
                        onChange={(e: any) => onChangeSelectEvaluation(e, item)}
                        disabled={!statusEdit}
                      >
                        {commentGBT241522018(
                          item.Code,
                          item.ID_Code,
                          item.Number_Report
                        )?.map((item, index) => (
                          <option key={index} value={item.value}>
                            {item.value}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
                {checkcommentGBT241522018(item.Evaluation) && (
                  <tr>
                    <td colSpan={4}></td>
                    <td colSpan={5}>
                      <textarea
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
                        name="Comment"
                        value={item.Comment}
                        onChange={(e: any) => onChangeInputComment(e, item)}
                        readOnly={statusEdit ? false : true}
                      />
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>

      <div className="flex gap-5 items-center mt-2">
        <div className="w-11/12">
          <h4 className="font-bold">{getTestResultCMAData[6]["Name_Code"]}</h4>
          <h4 className="font-bold">{getTestResultCMAData[6]["Note"]}</h4>
        </div>
        <div>
          <div
            className="cursor-pointer"
            onClick={() => showAttachmentFileCMA(getTestResultCMAData[6])}
          >
            <FaFileArrowUp size={32} />
          </div>
        </div>
      </div>
      <table className="w-full text-left table-auto mt-3 px-4">
        <thead className="relative bg-white !text-[#76838f] z-10">
          <th className="w-[11%]">Foot</th>
          <th className="w-[13%]">Standard Requirement</th>
          <th className="w-[13%]">Extra 10% Requirement</th>
          <th className="w-[13%]">Extra 20% Requirement</th>
          <th className="w-[10%]">Result</th>
          <th className="w-[10%]">Standard Status</th>
          <th className="w-[10%]">Extra 10% Status</th>
          <th className="w-[10%]">Extra 20% Status</th>
          <th className="w-[10%]">Comment</th>
        </thead>
        <tbody>
          {getTestResultCMAData[6]["Test_Result_Child"].map((item, index) => {
            const itemFail = getHighLightCMAData.find(
              (x: any) => x.Method_Name === item.Method_Name
            );
            return (
              <>
                <tr
                  className={`${
                    itemFail && item.Lab_No?.includes("RT")
                      ? "bg-[#e1e9ff]"
                      : ""
                  }`}
                  key={index}
                >
                  <td className="align-top">{item.Foot}</td>
                  <td className="align-top">{item.Standard_Requirement}</td>
                  <td className="align-top">{item.Extra_10_Requirement}</td>
                  <td className="align-top">{item.Extra_20_Requirement}</td>
                  <td className="align-top">
                    <input
                      className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      type="text"
                      name="Result"
                      value={item.Result}
                      onChange={(e: any) => onChangeInputResult(e, item)}
                      readOnly={statusEdit ? false : true}
                    />
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Standard_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Standard_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Standard_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Extra_10_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_10_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Extra_10_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-row items-center gap-1">
                      <input
                        className={`${
                          item.Extra_20_Requirement_Result === "Pass"
                            ? "text-green-600"
                            : "text-red-600"
                        } w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
                        name="Extra_20_Requirement_Result"
                        type="text"
                        readOnly
                        value={item.Extra_20_Requirement_Result}
                      />
                    </div>
                  </td>
                  <td className="align-top">
                    <div className="flex flex-col gap-2">
                      <select
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        name="Evaluation"
                        value={item.Evaluation}
                        onChange={(e: any) => onChangeSelectEvaluation(e, item)}
                        disabled={!statusEdit}
                      >
                        {commentGBT241522018(
                          item.Code,
                          item.ID_Code,
                          item.Number_Report
                        )?.map((item, index) => (
                          <option key={index} value={item.value}>
                            {item.value}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
                {checkcommentGBT241522018(item.Evaluation) && (
                  <tr>
                    <td colSpan={4}></td>
                    <td colSpan={5}>
                      <textarea
                        className="w-full text-[11px] bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 font-normal"
                        name="Comment"
                        value={item.Comment}
                        onChange={(e: any) => onChangeInputComment(e, item)}
                        readOnly={statusEdit ? false : true}
                      />
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>

      <h5 className="text-[14px] font-bold text-[#505050] mt-2">
        III. FAILED SAMPLE PICTURES
      </h5>
    </div>
  );
};

export default GBT241522018;
