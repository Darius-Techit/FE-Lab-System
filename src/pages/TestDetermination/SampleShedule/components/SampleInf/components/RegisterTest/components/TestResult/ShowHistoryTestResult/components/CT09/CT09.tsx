import { TableProps } from "../../../../../../../../../../../../utils/props/components/Table";
import TableScroll from "./Table/TableScroll";

type Props = {
    header: TableProps[];
    data: Array<Record<string, any>>;
    page: number;
    setPage: (data: any) => void;
    activeSort: {
        sortField: string;
        sortOrder: string;
    };
    setActiveSort: (data: any) => void;
    isLoading: boolean;
    setClicked?: any;
    setPoints?: any;
    setName?: any;
    setGetChooseRow?: (data: any) => void;
};

const CT09 = ({
    header,
    data,
    activeSort,
    setActiveSort,
    isLoading,
    page,
    setPage,
    setClicked,
    setPoints,
    setName,
}: Props) => {
    return (
        <div className="w-full h-full">
            <TableScroll
                header={header}
                data={data}
                page={page}
                setPage={setPage as any}
                activeSort={activeSort}
                setActiveSort={setActiveSort}
                isLoading={isLoading}
                setClicked={setClicked}
                setPoints={setPoints}
                setName={setName}
            />
        </div>
    );
};

export default CT09;
