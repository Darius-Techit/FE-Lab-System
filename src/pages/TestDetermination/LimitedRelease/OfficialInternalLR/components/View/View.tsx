import Typography from "../../../../../../components/common/Typography";
import { ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";
import { MdManageHistory } from "react-icons/md";
import { CgAttachment } from "react-icons/cg";
import { TbListDetails } from "react-icons/tb";
import { useState } from "react";
import History from "./components/History";
import Attachment from "./components/Attachment";
import FormDetail from "./components/FormDetail";

type Props = {
  contextMenuRef: any;
  dataOfficicalLR: ILimitedReleaseOfficialLR;
  name: any;
  clicked: any;
  points: any;
  tabName: string;
};

const View = ({
  contextMenuRef,
  name,
  clicked,
  points,
  dataOfficicalLR,
  tabName,
}: Props) => {
  const [openModal, setOpenModal] = useState(false);
  const [menuView, setMenuView] = useState("");

  const onClickMenuView = (item: string) => {
    setMenuView(item);
    setOpenModal(!openModal);
  };

  return (
    <>
      <div
        ref={contextMenuRef}
        className={`${
          clicked && name === "History_Update" ? "block " : "hidden "
        } transition-all ease-out duration-300 overflow-y-auto overflow-x-hidden fixed top-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%)] max-h-full`}
      >
        <div
          style={{
            position: "absolute",
            top: `${points.y}px`,
            left: `${points.x - 50}px`,
            boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
          }}
          className="flex flex-col gap-2 rounded bg-[#fff] p-3  transition-all duration-300 ease-in-out"
        >
          <Typography
            name="View"
            className="text-lg font-bold tracking-wider"
          />
          <div
            className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[16px]"
            onClick={() => onClickMenuView("History")}
          >
            <MdManageHistory />
            History
          </div>
          <div
            className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[16px]"
            onClick={() => onClickMenuView("Attachment")}
          >
            <CgAttachment />
            Attachment
          </div>
          <div
            className="flex flex-row gap-2 items-center hover:text-[#265fe2] cursor-pointer text-[16px]"
            onClick={() => onClickMenuView("Details")}
          >
            <TbListDetails />
            Details
          </div>
        </div>
      </div>

      {openModal && menuView === "History" && (
        <History
          openModal={openModal}
          setOpenModal={setOpenModal}
          data={dataOfficicalLR}
          tabName={tabName}
        />
      )}

      {openModal && menuView === "Attachment" && (
        <Attachment
          openModal={openModal}
          setOpenModal={setOpenModal}
          data={dataOfficicalLR}
        />
      )}

      {openModal && menuView === "Details" && (
        <FormDetail
          openModal={openModal}
          setOpenModal={setOpenModal}
          data={dataOfficicalLR}
          tabName={tabName}
        />
      )}
    </>
  );
};

export default View;
