import { useEffect, useRef, useState } from "react";
import flagEN from "../../assets/images/flag_en.png";
import flagTW from "../../assets/images/flag_tw.png";
import flagVN from "../../assets/images/flag_vn.png";
import { FaEarthAmericas } from "react-icons/fa6";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";

const languages = [
  {
    name: "English",
    icon: <img src={flagEN} alt="EN" className="w-7" />,
    state: "EN",
  },
  {
    name: "Vietnamese",
    icon: <img src={flagVN} alt="VN" className="w-7" />,
    state: "VN",
  },
  {
    name: "Chinese",
    icon: <img src={flagTW} alt="CN" className="w-7" />,
    state: "Chinese",
  },
];

const Languages = () => {
  const language = "EN";
  const dropDownRefLanguages = useRef<HTMLDivElement>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>(
    typeof language === "string" ? language : "EN"
  );
  const [openLanguages, setOpenLanguages] = useState(false);

  const onLanguage = () => {
    setOpenLanguages(!openLanguages);
  };

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
    // i18n.changeLanguage(language);
    // storage.set("language", language);
  };

  useEffect(() => {
    const clickOutsideContentLanguages = (e: any) => {
      if (
        dropDownRefLanguages.current &&
        !dropDownRefLanguages.current.contains(e.target)
      ) {
        setOpenLanguages(false);
      }
    };
    document.addEventListener("mousedown", clickOutsideContentLanguages);

    return () => {
      document.removeEventListener("mousedown", clickOutsideContentLanguages);
    };
  }, []);
  return (
    <div
      className="relative flex gap-2 items-center cursor-pointer"
      onClick={onLanguage}
      ref={dropDownRefLanguages}
    >
      <h3 className="flex gap-3 items-center text-base">
        <FaEarthAmericas />
        Languages
        {openLanguages ? <IoIosArrowDown /> : <IoIosArrowForward />}
      </h3>

      <div
        className={`${
          openLanguages ? "max-h-[1000px] px-5 py-5" : "max-h-0 px-5 py-0"
        } bg-white dark:bg-[#21283e] box-border rounded shadow-md min-w-48
                transition-all duration-500 ease-in-out overflow-hidden absolute top-16 -right-3 grid gap-5 z-0`}
      >
        {languages?.map((item: any, index: number) => (
          <div
            className="flex flex-row items-center gap-3 z-10"
            key={index}
            onClick={() => handleLanguageChange(item.state)}
          >
            <label
              className={`ms-2 text-sm font-medium  whitespace-nowrap flex gap-2 items-center cursor-pointer ${
                selectedLanguage === item.state
                  ? "text-[#265fe2] font-semibold dark:text-[#265fe2]"
                  : "text-slate-500 dark:text-gray-300"
              }`}
            >
              {item.name}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Languages;
