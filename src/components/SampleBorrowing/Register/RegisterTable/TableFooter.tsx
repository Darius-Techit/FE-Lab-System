import { RegisterTableFooterProps } from "../../../../utils/props/SampleBorrowing";

const TableFooter = ({ header, total }: RegisterTableFooterProps) => {
  return (
    <tfoot>
      <tr>
        {total.length !== 0 &&
          header &&
          header.map((item: any, index: number) => (
            <th
              key={index}
              className="border-y border-blue-gray-100 bg-blue-gray-50/50 py-4 px-2 text-center"
            >
              {item.state && total[0][item.state]}
            </th>
          ))}
      </tr>
    </tfoot>
  );
};

export default TableFooter;
