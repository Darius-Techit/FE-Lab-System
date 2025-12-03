type inputType = {
  display: string;
  state: string;
};

type Props = {
  data: inputType[];
  active: string;
  setActive: (state: string) => void;
  customClassNameTabs?: string;
};

const TabCustoms = ({
  data,
  active,
  setActive,
  customClassNameTabs,
}: Props) => {
  const onClickTab = (state: string) => {
    setActive(state);
  };

  return (
    <div className="flex flex-row gap-1  h-12 border-b-4 border-b-[#deeaf4] items-center text-center gap-3">
      {data.map((item, index) => (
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
      ))}
    </div>
  );
};

export default TabCustoms;
