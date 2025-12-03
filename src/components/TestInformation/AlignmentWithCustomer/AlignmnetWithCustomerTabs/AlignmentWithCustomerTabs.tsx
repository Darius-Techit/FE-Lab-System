import { useAppSelector } from "../../../../hook/useAppSelector";
import { RootState } from "../../../../store";

type inputType = {
  display: string;
  state: string;
  permission: string[];
};

type Props = {
  data: inputType[];
  active: string;
  setActive: (state: string) => void;
  customClassNameTabs?: string;
};

const AlignmentWithCustomerTabs = ({
  data,
  active,
  setActive,
  customClassNameTabs,
}: Props) => {
  const { user } = useAppSelector((state: RootState) => state.authState);

  const onClickTab = (state: string) => {
    setActive(state);
  };

  return (
    <div className="flex flex-row gap-1 h-12 border-b-4 border-b-[#deeaf4] items-center text-center gap-3">
      {data.map(
        (item, index) =>
          item.permission.includes(user.department) &&
          user.showAll === (import.meta.env.VITE_SHOW_ALL === "true") && (
            <div
              className={`h-full flex flex-row items-center font-bold cursor-pointer transition-all duration-300 ease-in-out tracking-wider 
              ${
                active === item.state
                  ? `border-b-4 border-b-solid text-[#4262ff] border-b-[#4262ff]  hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-[#4262ff]`
                  : `text-[#b5bec6]`
              } ${customClassNameTabs}`}
              key={index}
              onClick={() => onClickTab(item.state)}
            >
              {item.display}
            </div>
          )
      )}
    </div>
  );
};

export default AlignmentWithCustomerTabs;
