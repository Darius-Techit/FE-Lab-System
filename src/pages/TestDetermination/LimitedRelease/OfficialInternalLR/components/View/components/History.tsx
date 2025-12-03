import { useEffect, useState } from "react";
import { ConvertAllDate } from "../../../../../../../utils/helper/convert";

import { ILimitedReleaseOfficialLR } from "../../../../../../../interface/OfficialLR";

import Button from "../../../../../../../components/common/Button";
import Modal from "../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../../components/Modal/ModalHeader";
import LimitedReleaseApi from "../../../../../../../api/LimitedRelease/LimitedRelease";

import NoData from "../../../../../../../assets/images/no-data.jpg";

type Props = {
  data: ILimitedReleaseOfficialLR;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  tabName: string;
};

const History = ({ data, openModal, setOpenModal, tabName }: Props) => {
  const [dataHistoryView, setDataHistoryView] = useState([]);

  const getHistoryView = async () => {
    const res = await LimitedReleaseApi.getHistoryView({
      ID_Register_Test: data.ID_Register_Test,
      Lab_No: data.Lab_No,
      Module: tabName,
    });
    if (res.data.status === 200) {
      const transferData = res.data.data.map((item: any) => {
        return {
          Created_Date: ConvertAllDate(item.Created_Date),
          Created_User: item.Created_User,
          Lab_No: item.Lab_No,
          Module: item.Module,
          Remark: item.Remark,
          Status: item.Status,
        };
      });
      setDataHistoryView(transferData);
    }
  };

  useEffect(() => {
    getHistoryView();
  }, []);
  return (
    <Modal
      alignModel="center"
      openModal={openModal}
      setOpenModal={setOpenModal}
      style={{ width: "800px" }}
    >
      <ModalHeader setOpenModal={setOpenModal}>History View</ModalHeader>
      <ModalBody>
        {dataHistoryView.length > 0 ? (
          <div className="max-h-[400px] overflow-x-auto">
            {dataHistoryView?.map((item: any, index) => {
              return (
                <div className="ml-10" key={index}>
                  <div className="flex justify-between text-black opacity-75 text-[16px] font-bold">
                    <div>
                      {item.Created_Date} - {item.Created_User}
                    </div>
                  </div>
                  <div className="text-[16px] ml-8">{item.Status}</div>
                  <div className="text-[16px] ml-8 italic">
                    Last Modified By : {item.Module}
                  </div>
                  <div className="text-[16px] ml-14 whitespace-break-spaces">
                    {item.Remark}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="relative my-5 text-center">
            <img
              src={NoData}
              alt="no_data"
              className="block w-[250px] object-cover m-auto"
            />
          </div>
        )}
      </ModalBody>
      <div className="flex gap-2 justify-end items-center px-4 pt-4 pb-2 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
        <Button
          label={"Close"}
          type="button"
          className="text-white bg-gradient-to-r from-[#ff0000] via-[#ff0000] to-[#ff0000] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
          onClick={() => setOpenModal(!openModal)}
        />
      </div>
    </Modal>
  );
};

export default History;
