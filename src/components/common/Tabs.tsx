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

const Tabs = ({ data, active, setActive, customClassNameTabs }: Props) => {
  const onClickTab = (state: string) => {
    setActive(state);
  };

  return (
    <div className="flex flex-row gap-1 my-3 h-12">
      {data.map((item, index) => (
        <div
          className={`font-light border-2  transition duration-700 ease-in-out
              ${
                active === item.state
                  ? `text-white border-transparent bg-gradient-to-r from-[#3978f1] to-[#2058dd] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-[#4a4543]`
                  : `text-[#2058dd] border-solid border-[#3978f1]`
              }
              font-medium rounded-full px-2.5 pt-2 pb-1 text-center me-2 mb-2 tracking-wider cursor-pointer text-[12px] ${customClassNameTabs}`}
          key={index}
          onClick={() => onClickTab(item.state)}
        >
          {item.display}
        </div>
      ))}
    </div>
  );
};

export default Tabs;
