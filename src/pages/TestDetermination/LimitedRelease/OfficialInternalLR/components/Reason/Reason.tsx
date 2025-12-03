import { useEffect, useState } from "react";
import {
  ILimitedReleaseOfficialLR,
  reasonOfficialInternalLR,
} from "../../../../../../interface/OfficialLR";
import Button from "../../../../../../components/common/Button";
import Modal from "../../../../../../components/Modal/Modal";
import ModalHeader from "../../../../../../components/Modal/ModalHeader";
import ModalBody from "../../../../../../components/Modal/ModalBody";

import { IoWarning } from "react-icons/io5";
import SelectedSearch from "../../../../../../components/common/SelectedSearch";

import { Toast } from "../../../../../../utils/helper/Toasts";
import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
import TextArea from "../../../../../../components/common/TextArea";

type Props = {
  dataOfficicalLR: ILimitedReleaseOfficialLR;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
  tabName: string;
};

type IReason = {
  name: string;
  target: {
    label: string;
    value: string;
  };
  FD_Comment: string;
};

export interface IValidationErrors {
  formReason?: { [key: number]: string[] };
}

const Reason = ({
  dataOfficicalLR,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
  tabName,
}: Props) => {
  const [validationErrors, setValidationErrors] = useState<IValidationErrors>(
    {}
  );
  const [openModalReason, setOpenModalReason] = useState<boolean>(false);
  const [reasonList, setReasonList] = useState<IReason[]>([]);

  useEffect(() => {
    if (getNameColumn === "Reason") {
      if (dataOfficicalLR && Object.keys(dataOfficicalLR).length !== 0) {
        const methods = dataOfficicalLR.Method_Name.replace(/\s+/g, "").split(
          "@"
        );

        const methodReason = methods.map((item: string, index: number) => ({
          name: item,
          target: {
            label:
              dataOfficicalLR.Reason !== "" && dataOfficicalLR.Reason !== null
                ? dataOfficicalLR.Reason.split("@")[index].trim()
                : "",
            value:
              dataOfficicalLR.Reason !== "" && dataOfficicalLR.Reason !== null
                ? dataOfficicalLR.Reason.split("@")[index].trim()
                : "",
          },
          FD_Comment: "",
        }));

        setReasonList(methodReason);
      }

      setOpenModalReason(true);
    }
  }, [getNameColumn]);

  const onChangeOptions = (e: any) => {
    const { name, value } = e.target;

    setReasonList((prev) =>
      prev.map((item) =>
        item.name === name
          ? value === null
            ? {
                ...item,
                target: {
                  label: "",
                  value: "",
                },
              }
            : { ...item, target: value }
          : item
      )
    );

    if (value !== null) {
      setValidationErrors((prev) => ({
        ...prev,
        formReason: {
          ...prev.formReason,
          [name]: (prev.formReason?.[name] || []).filter(
            (msg) => !msg.includes("Please do not")
          ),
        },
      }));
    }
  };

  const validateTest = () => {
    const errors: IValidationErrors = {};

    const reasonErrors: { [key: number]: string[] } = {};
    reasonList.forEach((reasonItem: IReason) => {
      const testErrorMessages: string[] = [];

      if (reasonItem.target.value.trim() === "") {
        testErrorMessages.push("Please do not leave it blank");
      } else if (reasonItem.target.value === "Other") {
        if (!reasonItem.FD_Comment || reasonItem.FD_Comment.trim() === "") {
          testErrorMessages.push("Please do not leave it blank");
        }
      }

      if (
        reasonItem.target.value === "Other" &&
        (!reasonItem.FD_Comment || reasonItem.FD_Comment.trim() === "")
      ) {
        testErrorMessages.push("Please do not leave it blank");
      }

      if (testErrorMessages.length > 0) {
        reasonErrors[reasonItem.name as any] = testErrorMessages;
      }
    });

    if (Object.keys(reasonErrors).length > 0) {
      errors.formReason = reasonErrors;
    }

    return errors;
  };

  const handleSubmit = async () => {
    const errors = validateTest();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
    } else {
      try {
        const transferData = reasonList.map((item: IReason) => {
          return {
            name: item.name,
            remark: item.target.value,
            FD_Comment: item.FD_Comment || "",
          };
        });

        const res = await LimitedReleaseApi.addUploadReasonOfficialInternalLR({
          ID_Register_Test: dataOfficicalLR.ID_Register_Test,
          Lab_No: dataOfficicalLR.Lab_No,
          Reason: transferData,
          tabName: tabName,
        });
        if (res.data.status === 200) {
          Toast.fire({
            icon: "success",
            title: res.data.message,
          });
          setOpenModalReason(!openModalReason);
          setRefreshKey((oldKey: any) => oldKey + 1);
        } else {
          Toast.fire({
            icon: "error",
            title: res.data.message,
          });
          setRefreshKey((oldKey: any) => oldKey + 1);
        }
      } catch (error: any) {
        console.log(error);
      }
    }
  };

  const onChangeFDComment = (methodName: string, e: any) => {
    const comment = e.target.value;
    setReasonList((prev) =>
      prev.map((item) =>
        item.name === methodName ? { ...item, FD_Comment: comment } : item
      )
    );
  };

  useEffect(() => {
    if (!openModalReason) {
      setValidationErrors({});
      setGetNameColumn("");
    }
  }, [openModalReason]);
  return (
    <Modal
      alignModel="center"
      openModal={openModalReason}
      setOpenModal={setOpenModalReason}
      style={{ width: "500px" }}
      classNameWidth=""
    >
      <form>
        <ModalHeader setOpenModal={setOpenModalReason}>Reason</ModalHeader>
        <ModalBody>
          <div className="flex flex-row items-center gap-2 font-bold text-red-600">
            <IoWarning size={23} />
            <div>Warning: Please ensure it matches the data in Smartsheet</div>
          </div>
          <div className="max-h-[600px] overflow-y-auto">
            {reasonList.map((item: any, index) => {
              return (
                <div className="mt-4">
                  <SelectedSearch
                    key={index}
                    label={item.name}
                    name={item.name}
                    options={reasonOfficialInternalLR(item.name)}
                    value={item.target}
                    onChange={(e: any) => onChangeOptions(e)}
                    helperText={
                      item.target.value !== "Other" &&
                      validationErrors.formReason?.[item.name]?.some((msg) =>
                        msg.includes("Please do not leave it blank")
                      ) &&
                      "Please do not leave it blank"
                    }
                    menuPortalTarget={document.body}
                    menuPosition="absolute"
                    menuPlacement="auto"
                  />

                  {item.target.value === "Other" && (
                    <div className="grid grid-cols-2 gap-2">
                      <div className="col-span-2 mt-2">
                        <TextArea
                          label="FD Comment"
                          name="FD_Comment"
                          rows={2}
                          value={item.FD_Comment}
                          onChange={(e: any) => onChangeFDComment(item.name, e)}
                          helperText={
                            validationErrors.formReason?.[item.name]?.some(
                              (msg) =>
                                msg.includes("Please do not leave it blank")
                            ) && "Please do not leave it blank"
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ModalBody>
        <div className="flex gap-2 justify-end items-center px-4 pt-4 pb-2 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
          <Button
            label={"Apply"}
            type="button"
            onClick={handleSubmit}
            className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
          />
          <Button
            label={"Close"}
            type="button"
            className="text-white bg-gradient-to-r from-[#ff0000] via-[#ff0000] to-[#ff0000] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
            onClick={() => setOpenModalReason(false)}
          />
        </div>
      </form>
    </Modal>
  );
};

export default Reason;
