import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ILimitedReleaseOfficialLR } from "../../../../../../../interface/OfficialLR";

import Modal from "../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../../components/Modal/ModalHeader";
import Button from "../../../../../../../components/common/Button";
import Typography from "../../../../../../../components/common/Typography";

import { LiaFileDownloadSolid } from "react-icons/lia";
import NoData from "../../../../../../../assets/images/no-data.jpg";
import LimitedReleaseApi from "../../../../../../../api/LimitedRelease/LimitedRelease";
import Slick from "../../../../../../../components/common/Slick";

type Props = {
  data: ILimitedReleaseOfficialLR;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
};

const Attachment = ({ data, openModal, setOpenModal }: Props) => {
  const [defectList, setDefectList] = useState([]);

  const attachmentFile = [
    {
      name: "DEFECT",
      attachment_name: "",
      link: "",
    },
    {
      name: "DTR",
      attachment_name: data.Attachment_Name_DTR,
      link: data.Attachment_DTR,
    },
    {
      name: "FTR",
      attachment_name: data.Attachment_Name_FTR,
      link: data.Attachment_FTR,
    },
    {
      name: "FGT",
      attachment_name: data.Attachment_Name_FGT,
      link: data.Attachment_FGT,
    },
    {
      name: "FIT Test Report",
      attachment_name: data.Attachment_Name_FIT_Test_Report,
      link: data.Attachment_FIT_Test_Report,
    },
    {
      name: "Wear Test Report",
      attachment_name: data.Attachment_Name_Wear_Test_Report,
      link: data.Attachment_Wear_Test_Report,
    },
    {
      name: "The alignment E-mail with LO",
      attachment_name: data.Attachment_Name_Email_LO,
      link: data.Attachment_Email_LO,
    },
    {
      name: "The commitment E-mail from T2",
      attachment_name: data.Attachment_Name_Email_T2,
      link: data.Attachment_Email_T2,
    },
  ];

  const [isActive, setActive] = useState(attachmentFile[0]);

  const getDefect = async (data: Object) => {
    try {
      const response = await LimitedReleaseApi.getDefectFGTOfficialInternalLR(
        data
      );
      if (response.data.status === 200) {
        setDefectList(response.data.data);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (isActive.name === "DEFECT" && data.Release_Type === "FGT") {
      getDefect({
        ID_Register_Test: data.ID_Register_Test,
        Lab_No: data.Lab_No,
        Method_Name: data.Method_Name,
      });
    }
  }, [isActive]);

  return (
    <Modal
      alignModel="center"
      openModal={openModal}
      setOpenModal={setOpenModal}
      style={{ width: "1300px" }}
    >
      <ModalHeader setOpenModal={setOpenModal}> &nbsp;</ModalHeader>
      <ModalBody>
        {data.Attachment_Name_DTR ||
        data.Attachment_Name_FTR ||
        data.Attachment_Name_FGT ||
        data.Attachment_Name_FIT_Test_Report ||
        data.Attachment_Name_Wear_Test_Report ||
        data.Attachment_Name_Email_LO ||
        data.Attachment_Name_Email_T2 ? (
          <>
            <div className="grid grid-cols-8 gap-2">
              <div className="col-span-2 flex flex-col gap-2">
                <Typography
                  name="Attachment File"
                  className="text-2xl font-bold tracking-widest text-[#243448] my-2 text-center"
                />
                {attachmentFile.map((item, index) => {
                  return item.name === "DEFECT" ? (
                    <button
                      key={index}
                      className={`border-box py-5 px-3 bg-red-700 text-white cursor-pointer
                                  ${
                                    isActive.name === item.name
                                      ? "opacity-100"
                                      : "opacity-75"
                                  }`}
                      onClick={() => setActive(item)}
                    >
                      <Typography
                        name={item.name}
                        className="text-sm text-white font-bold"
                      />
                      <div className="opacity-75 overflow-hidden whitespace-nowrap">
                        {item.attachment_name}
                      </div>
                    </button>
                  ) : null;
                })}
                {/* {attachmentFile.map((item, index) => {
                  return item.attachment_name ? (
                    <button
                      key={index}
                      className={`border-box py-2 px-3 bg-[#243448] text-white cursor-pointer
                                  ${
                                    isActive.name === item.name
                                      ? "opacity-100"
                                      : "opacity-75"
                                  }`}
                      onClick={() => setActive(item)}
                    >
                      <Typography
                        name={item.name}
                        className="text-sm text-white font-bold"
                      />
                      <div className="opacity-75 overflow-hidden whitespace-nowrap">
                        {item.attachment_name}
                      </div>
                    </button>
                  ) : null;
                })} */}
              </div>
              <div className="col-span-6">
                {isActive.name !== "DEFECT" && (
                  <div>
                    <div className="bg-[#2b62dd] text-white h-[50px] text-2xl font-bold flex flex-row items-center justify-center">
                      {isActive.name}
                    </div>
                    {["pdf"].includes(
                      isActive.attachment_name.split(".")[1]
                    ) ? (
                      <iframe
                        src={`${
                          import.meta.env.VITE_URLS
                        }file-url/get-limited-release-attachment?Attachment=${
                          isActive.link
                        }#toolbar=0&zoom=50`}
                        className="w-full h-[500px] border-none"
                      />
                    ) : ["jpg", "jpeg", "png"].includes(
                        isActive.attachment_name.split(".")[1]
                      ) ? (
                      <div className="w-full h-[500px] border-none">
                        <img
                          src={`${
                            import.meta.env.VITE_URLS
                          }file-url/get-limited-release-attachment?Attachment=${
                            isActive.link
                          }`}
                          className="block w-full h-full m-auto object-cover"
                          alt={isActive.name}
                        />
                      </div>
                    ) : (
                      <div className="relative w-full h-[500px]">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
                          <Link
                            to={`${
                              import.meta.env.VITE_URLS
                            }file-url/get-limited-release-attachment?Attachment=${
                              isActive.link
                            }`}
                          >
                            <LiaFileDownloadSolid
                              size={250}
                              className="block m-auto"
                            />
                            <div className="text-2xl">
                              Please click to download the file!
                            </div>
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {isActive.name === "DEFECT" && data.Release_Type === "FGT" && (
                  <div className="mb-5">
                    <div className="bg-red-700 text-white h-[50px] text-2xl font-bold flex flex-row items-center justify-center">
                      {isActive.name}
                    </div>
                    {defectList.length === 0 ? (
                      <div className="relative my-5 text-center">
                        <img
                          src={NoData}
                          alt="no_data"
                          className="block w-[250px] object-cover m-auto"
                        />
                      </div>
                    ) : (
                      <Slick setDot={true} setArrow={true} swipe={true}>
                        {defectList.map((itemSlick: any, index: number) => (
                          <div key={index}>
                            <img
                              src={`${
                                import.meta.env.VITE_URLS
                              }file-url/get-attachment-file-report-result?Attachment=${
                                itemSlick.File
                              }`}
                              alt={itemSlick.File}
                              className="w-[500px] h-[500px] object-cover block m-auto mb-5"
                            />
                          </div>
                        ))}
                      </Slick>
                    )}
                  </div>
                )}
              </div>
            </div>
          </>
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

export default Attachment;
