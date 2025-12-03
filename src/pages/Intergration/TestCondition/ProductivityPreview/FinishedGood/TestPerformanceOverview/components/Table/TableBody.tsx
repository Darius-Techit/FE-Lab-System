import NoData from "../../../../../../../../assets/images/no-data.jpg";
import Typography from "../../../../../../../../components/common/Typography";
import { TableProps } from "../../../../../../../../utils/props/components/Table";

type TableHeaderProps = {
  header1: TableProps[];
  header2: TableProps[];
  data: Array<Record<string, any>>;
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight?: (key: number, data: any) => void;
  setOpenModalRow?: (item: boolean) => void;
};

const TableBody = ({
  header1,
  header2,
  data,
  activeRow,
  onActiveRow,
  onActiveRowRight,
  setOpenModalRow,
}: TableHeaderProps) => {
  return (
    <>
      <tbody>
        {data?.length === 0 ? (
          <tr>
            <td
              colSpan={header1.length + header2.length - 1}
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
              <td className="text-center px-6 py-4">{item.Machine_Name}</td>
              <td className="text-center px-6 py-4">{item.Machine_No}</td>
              <td className="text-center px-6 py-4">{item.Tester}</td>
              <td className="text-center px-6 py-4">{item.Method_Name}</td>
              <td className="text-center px-6 py-4">{item.Waiting}</td>
              <td className="text-center px-6 py-4">{item.Testing}</td>
              <td className="text-center px-6 py-4">{item.Done}</td>
              <td className="px-6 py-4">
                {parseFloat(item.Target) % 1 !== 0
                  ? parseFloat(item.Target).toFixed(1)
                  : parseFloat(item.Target)}
              </td>
              <td
                className={`px-6 py-4 ${
                  item.Effeciency < 100 && item.Effeciency !== 0
                    ? "text-red-600"
                    : item.Effeciency === 0
                    ? ""
                    : "text-[#00b050]"
                }`}
              >
                {item.Effeciency === 0 || item.Effeciency === null ? (
                  <>{item.Effeciency}</>
                ) : (
                  <>{parseFloat(item.Effeciency).toFixed(2)}%</>
                )}
              </td>
              <td className="text-center px-6 py-4">{item.Warning}</td>
            </tr>
          ))
        )}
      </tbody>
    </>
  );
};

export default TableBody;
