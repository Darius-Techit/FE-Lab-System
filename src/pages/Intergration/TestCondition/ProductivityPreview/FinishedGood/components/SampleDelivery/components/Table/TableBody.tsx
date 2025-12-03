import { TableProps } from "../../../../../../../../../utils/props/components/Table";
import Typography from "../../../../../../../../../components/common/Typography";
import NoData from "../../../../../../../../../assets/images/no-data.jpg";
import { IProductivityReviewFinishGood } from "../../../../../../../../../interface/ProductivityReview";

type TableBodyProps = {
  headerRow1: TableProps[];
  headerRow2: TableProps[];
  data: IProductivityReviewFinishGood[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight?: (key: number, data: any) => void;
  setOpenModalRow?: (item: boolean) => void;
};

const TableBody = ({
  headerRow1,
  headerRow2,
  data,
  activeRow,
  onActiveRow,
  onActiveRowRight,
  setOpenModalRow,
}: TableBodyProps) => {
  return (
    <tbody>
      {data?.length === 0 ? (
        <tr>
          <td
            colSpan={headerRow1.length + headerRow2.length - 1}
            className="text-center px-6 py-4"
          >
            <div className="relative my-5">
              <img
                src={NoData}
                alt="no_data"
                className="block w-[119px] object-cover m-auto"
              />
              <Typography
                className="text-xl text-slate-600 font-bold"
                name="No data available"
              />
            </div>
          </td>
        </tr>
      ) : (
        data?.map((item, index) => (
          <tr
            key={index}
            className={`${
              index % 2 === 0
                ? activeRow === index
                  ? "bg-[#2159de]/60 text-white"
                  : "bg-white dark:bg-[#202940] dark:text-white"
                : activeRow === index
                ? "bg-[#2159de]/60 text-white"
                : "bg-slate-50 dark:bg-[#202940] dark:text-white"
            } transition-all ease-linear duration-100 border-b dark:border-none cursor-pointer text-center`}
            onClick={() => onActiveRow(index, item)}
            onContextMenu={(e) => {
              e.preventDefault();
              setOpenModalRow?.(true);
              onActiveRowRight?.(index, item);
            }}
          >
            <td className="px-6 py-4 w-[180px]">{item.Machine_Name}</td>
            <td className="px-6 py-4 w-[180px]">{item.Method_Name}</td>
            <td
              className={`px-6 py-4 w-[130px] ${
                item.Test_Condition === "Available"
                  ? "text-[#00bb6d]"
                  : "text-[#c00000]"
              }`}
            >
              {item.Test_Condition}
            </td>
            <td
              className={`px-6 py-4 w-[180px] ${
                item.Risk_Level && item.Risk_Level !== 0
                  ? item.Risk_Level <= 100
                    ? "bg-[#e2f0d9]"
                    : item.Risk_Level <= 105
                    ? "bg-[#ffe699] text-[#c00000]"
                    : item.Risk_Level > 105
                    ? "bg-[#f8cbad] text-[#c00000]"
                    : ""
                  : ""
              }`}
            >
              {item.Risk_Level === null || item.Risk_Level === 0
                ? ""
                : `${item.Risk_Level}%`}
            </td>
            {/* <td className="px-6 py-4 w-[180px]">{item.Not_Yet_Booked}</td> */}
            <td className="px-6 py-4 w-[50px]">{item.Not_Yet_Receive}</td>
            <td className="px-6 py-4 w-[50px]">{item.Received}</td>
            <td className="px-6 py-4 w-[50px]">{item.Target}</td>
            <td className="px-6 py-4 w-[50px]">{item.Warning_Action}</td>
          </tr>
        ))
      )}
    </tbody>
  );
};

export default TableBody;
