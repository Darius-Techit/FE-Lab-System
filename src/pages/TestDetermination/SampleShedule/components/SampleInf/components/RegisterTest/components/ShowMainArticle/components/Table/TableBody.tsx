import Typography from "../../../../../../../../../../../components/common/Typography";
import { TableProps } from "../../../../../../../../../../../utils/props/components/Table";
import NoData from "../../../../../../../../../../../../src/assets/images/no-data.jpg";
import { IRegisterTestMainArtList } from "../../../../../../../../../../../interface/RegisterTest";

type TableHeaderProps = {
  header: TableProps[];
  data: IRegisterTestMainArtList[];
  activeRow: null | number | undefined;
  onActiveRow: (key: number, data: any) => void;
  onActiveRowRight?: (key: number, data: any) => void;
  setOpenModalRow?: (item: boolean) => void;
  setRefreshKey: (data: any) => void;
  setClicked?: any;
  setPoints?: any;
  setName?: any;
};

const TableBody = ({
  header,
  data,
  activeRow,
  onActiveRowRight,
  onActiveRow,
  setClicked,
  setPoints,
  setName,
}: TableHeaderProps) => {
  return (
    <>
      <tbody>
        {data?.length === 0 ? (
          <tr>
            <td colSpan={header?.length} className="text-center px-4 py-4">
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
          <>
            {data?.map((item, index) => (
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
                } transition-all ease-linear duration-100 border-b dark:border-none cursor-pointer`}
                onClick={() => onActiveRow(index, item)}
                onContextMenu={(e: any) => {
                  if (onActiveRowRight) onActiveRowRight(index, item);
                  e.preventDefault();
                  setName("View_Article_List");
                  setClicked((prevClicked: any) =>
                    index !== activeRow ? true : !prevClicked
                  );
                  setPoints({
                    x: e.pageX,
                    y: e.pageY,
                  });
                }}
              >
                <td className="text-center px-4 py-4">{item.Lab_No}</td>
                <td className="text-center px-4 py-4">{item.Form_Type}</td>
                <td className="text-center px-4 py-4">{item.Article}</td>
                <td className="text-center px-4 py-4">{item.Model_ID}</td>
                <td className="text-center px-4 py-4">{item.Season}</td>
                <td className="text-center px-4 py-4">{item.Stage}</td>
                <td className="text-center px-4 py-4">{item.MaterialWay}</td>
                <td className="text-center px-4 py-4">{item.Size}</td>
                <td className="text-center px-4 py-4">{item.Test_Type}</td>
                <td className="text-center px-4 py-4">{item.Product_Level}</td>
                <td className="text-center px-4 py-4">{item.DEVCODE}</td>
                <td className="text-center px-4 py-4">{item.Main_Sub}</td>
                <td className="text-center px-4 py-4">{item.Code}</td>
                <td className="text-center px-4 py-4">{item.Test_Status}</td>
                <td className="text-center px-4 py-4">
                  {item.Report_Finished_Date}
                </td>
              </tr>
            ))}
          </>
        )}
      </tbody>
    </>
  );
};

export default TableBody;
