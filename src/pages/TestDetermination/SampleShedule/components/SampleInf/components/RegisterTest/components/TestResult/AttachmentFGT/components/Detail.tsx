import { IAttachmentFGT } from "../../../../../../../../../../../interface/FGTAttachment";
import { ConvertDate } from "../../../../../../../../../../../utils/helper/convert";

import NoData from "../../../../../../../../../../../assets/images/no-data.jpg";
import Typography from "../../../../../../../../../../../components/common/Typography";

import { VscEye } from "react-icons/vsc";

import { ImFilePicture } from "react-icons/im";
import { FaRegFileAlt } from "react-icons/fa";
import { FaRegTrashAlt } from "react-icons/fa";
import {
  swalWithBootstrapButtons,
  Toast,
} from "../../../../../../../../../../../utils/helper/Toasts";
import RegisterTestApi from "../../../../../../../../../../../api/RegisterTest/RegisterTest";

type Props = {
  data: IAttachmentFGT[];
  setRefreshKey: (item: any) => void;
  showAttachmentFile: (item: string) => void;
  isHideFunction: boolean;
};

const Detail = ({
  data,
  setRefreshKey,
  showAttachmentFile,
  isHideFunction,
}: Props) => {
  const removeAttachementFile = async (item: IAttachmentFGT) => {
    if (Object.entries(item).length !== 0) {
      swalWithBootstrapButtons
        .fire({
          title: "Are you sure?",
          text: "You won't be able to recover this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, delete it!",
          cancelButtonText: "No, cancel",
          reverseButtons: true,
        })
        .then(async (result) => {
          if (result.isConfirmed) {
            const response = await RegisterTestApi.removeAttachmentFileFGT(
              item
            );
            if (response.data.status === 200) {
              swalWithBootstrapButtons.fire({
                title: "Delete",
                text: response.data.message,
                icon: "success",
              });
              setRefreshKey((oldKey: any) => oldKey + 1);
            } else {
              swalWithBootstrapButtons.fire({
                title: "Error",
                text: response.data.message,
                icon: "error",
              });
            }
          }
        });
    } else {
      Toast.fire({
        icon: "error",
        title: "Please choose a row in Attachment File!",
      });
    }
  };

  return (
    <div className="">
      {data.length === 0 ? (
        <div className="relative my-5 text-center">
          <img
            src={NoData}
            alt="no_data"
            className="block w-[95px] object-cover m-auto"
          />
          <Typography
            className="text-sm text-slate-600 font-medium"
            name="No data available"
          />
        </div>
      ) : (
        <div className="mt-3 flex flex-col gap-2">
          {data.map((item, index) => (
            <div
              className="flex justify-between px-3 py-2 rounded-md border-2 border-solid"
              key={index}
            >
              <div className="flex flex-row gap-2 items-center">
                <div>
                  {item.File_Type === "Picture" ? (
                    <ImFilePicture size={30} />
                  ) : (
                    <FaRegFileAlt size={30} />
                  )}
                </div>
                <div>
                  <div>{item.File_Name.split(".")[0]}</div>
                  <div>
                    Created By: {item.Created_User} -{" "}
                    {ConvertDate(item.Dated_User)}
                  </div>
                </div>
              </div>
              <div className="flex flex-row gap-2 items-center">
                <div
                  className="cursor-pointer"
                  onClick={() => showAttachmentFile(item.File)}
                >
                  <VscEye size={30} />
                </div>
                {!isHideFunction && (
                  <div className="cursor-pointer">
                    <FaRegTrashAlt
                      size={30}
                      onClick={() => removeAttachementFile(item)}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Detail;
