import { useEffect, useState } from "react";
import Button from "../../../../../../../components/common/Button";
import Input from "../../../../../../../components/common/Input";
import Modal from "../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../components/Modal/ModalBody";
import { ILimitedReleaseOfficialLR } from "../../../../../../../interface/OfficialLR";
type Props = {
  data: ILimitedReleaseOfficialLR;
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  tabName: string;
};
const FormDetail = ({ data, openModal, setOpenModal, tabName }: Props) => {
  const [height, setHeight] = useState(window.innerHeight);
  // console.log(data.Rejected_Test.replace("@", ","));
  //Height
  const updateDimensions = () => {
    setHeight(window.innerHeight);
  };

  useEffect(() => {
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  return (
    <>
      <Modal
        alignModel={"right"}
        openModal={openModal}
        setOpenModal={setOpenModal}
        classNameWidth={
          "w-[450px] lg:w-full lg:top-2/4 lg:left-2/4 lg:-translate-y-2/4 lg:-translate-x-2/4 lg:max-h-full lg:right-0"
        }
        classNameRound={"rounded-none"}
      >
        <ModalBody>
          <h1 className="text-center text-[24px]">
            {tabName === "Official LR"
              ? "OFFICIAL LR DETAILS"
              : "INTERNAL LR DETAILS"}
          </h1>
          <div
            className="overflow-auto flex flex-col gap-2"
            style={{ height: `${height - 180}px` }}
          >
            {tabName === "Official LR" && (
              <div className="grid grid-cols-2 items-center">
                <label>Ticket ID</label>
                <div>
                  <Input
                    label=""
                    type="text"
                    name="Ticket_ID"
                    value={data.Ticket_ID ? data.Ticket_ID : ""}
                    customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                    classNameLabel="text-black !text-[12px] w-28"
                    readonly={true}
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 items-center">
              <label>Release type</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Release_Type"
                  value={data.Release_Type}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Rejected Test Type</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Rejected_Test_Type"
                  value={data.Rejected_Test_Type.replace("@", ",")}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>BOM/BR Date</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="BOM_BR_Date"
                  value={data.BOM_BR_Date}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Category</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Category"
                  value={data.Category}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Intended Use</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Intended_Use"
                  value={data.Intended_Use}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Season</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Season"
                  value={data.Season}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Model Name</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Model_Name"
                  value={data.Model_Name}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Article</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Article"
                  value={data.Article}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Milestone</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Milestone"
                  value={data.Milestone}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Model ID</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Model_ID"
                  value={data.Model_ID}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Supplier Material ID</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Supplier_Material_ID"
                  value={data.Supplier_Material_ID}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>T2 Supplier Name</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="T2_Supplier_Name"
                  value={data.T2_Supplier_Name}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Material Name</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Material_Name"
                  value={data.Material_Name}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Part Group</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Part_Group"
                  value={data.Part_Group}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Rejected Test</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Rejected_Test"
                  value={data.Rejected_Test.replace("@", ",")}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Reason</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Reason"
                  value={data.Reason ? data.Reason : ""}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Wear Test Report</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Wear_Test_Report"
                  value={data.Wear_Test_Report ? data.Wear_Test_Report : ""}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Is the material laminated?</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Material_Name"
                  value={""}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Date Requested</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Date_Requested"
                  value={data.Date_Requested ? data.Date_Requested : ""}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Lab Sup. Validation</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Release_Reject"
                  value={data.Release_Reject ? data.Release_Reject : ""}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>
                New/Send back for more inf/ Ready for evaluation/Update
                system/Resolved/Pending
              </label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Material_Name"
                  value={""}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Responsible for Releasing</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Responsible_For_Releasing"
                  value={
                    data.Responsible_For_Releasing
                      ? data.Responsible_For_Releasing
                      : ""
                  }
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Mr. Yancy/Mr. Alvin/Mr. Dareios/Mr. Leon</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Lab"
                  value={""}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 items-center">
              <label>Requester email</label>
              <div>
                <Input
                  label=""
                  type="text"
                  name="Email"
                  value={data.Email ? data.Email : ""}
                  customClassNameInput="flex-1 !p-[0px] !pl-[5px] !text-[12px] !text-gray-500"
                  classNameLabel="text-black !text-[12px] w-28"
                  readonly={true}
                />
              </div>
            </div>
          </div>
        </ModalBody>
        <div className="flex gap-2 justify-end items-center p-4 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
          <Button
            label={"Cancel"}
            type="button"
            onClick={() => setOpenModal(false)}
            className="bg-red-500  hover:bg-red-500/90 focus:ring-red-400/60"
          />
        </div>
      </Modal>
    </>
  );
};

export default FormDetail;
