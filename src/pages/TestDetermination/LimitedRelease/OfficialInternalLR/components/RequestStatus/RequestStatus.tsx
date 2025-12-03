// import { useEffect, useState } from "react";
// import { Toast } from "../../../../../../utils/helper/Toasts";
// import LimitedReleaseApi from "../../../../../../api/LimitedRelease/LimitedRelease";
// import * as Yup from "yup";
// import { useFormik } from "formik";
// import { ILimitedReleaseOfficialLR } from "../../../../../../interface/OfficialLR";
// import Modal from "../../../../../../components/Modal/Modal";
// import ModalHeader from "../../../../../../components/Modal/ModalHeader";
// import ModalBody from "../../../../../../components/Modal/ModalBody";
// import Button from "../../../../../../components/Button";
// import Input from "../../../../../../components/Input";
// import Select from "../../../../../../components/Select";

// type Props = {
//   dataOfficicalLR: ILimitedReleaseOfficialLR;
//   getNameColumn: string;
//   setGetNameColumn: (column: string) => void;
//   setRefreshKey: (item: any) => void;
// };

// const ListRequestStatus = [
//   { value: "New", name: "New" },
//   { value: "Send Back", name: "Send Back" },
//   { value: "Resolved", name: "Resolved" },
// ];

// const RequestStatus = ({
//   dataOfficicalLR,
//   getNameColumn,
//   setGetNameColumn,
//   setRefreshKey,
// }: Props) => {
//   const [openModalStatus, setopenModalStatus] = useState<boolean>(false);
//   const [selectedStatus, setSelectedStatus] = useState("");

//   useEffect(() => {
//     if (getNameColumn === "Request_Status") {
//       setopenModalStatus(!openModalStatus);
//       if (dataOfficicalLR.Request_Status !== null) {
//         setSelectedStatus(dataOfficicalLR.Request_Status);
//       } else {
//         setSelectedStatus("");
//       }
//     }
//   }, [getNameColumn, dataOfficicalLR]);

//   useEffect(() => {
//     if (!openModalStatus) {
//       setGetNameColumn("");
//     }
//   }, [openModalStatus]);

//   const addUploadRequestStatusOfficialInternalLRF = async () => {
//     try {
//       const response =
//         await LimitedReleaseApi.addUploadRequestStatusOfficialInternalLRF({
//           ID_Register_Test: dataOfficicalLR.ID_Register_Test,
//           Season: dataOfficicalLR.Season,
//           Article: dataOfficicalLR.Article,
//           Lab_No: dataOfficicalLR.Lab_No,
//           Method_Name: dataOfficicalLR.Method_Name,
//           Request_Status: selectedStatus,
//         });
//       if (response.data.status === 200) {
//         Toast.fire({
//           icon: "success",
//           title: response.data.message,
//         });
//         setopenModalStatus(!openModalStatus);
//         setRefreshKey((oldKey: any) => oldKey + 1);
//       } else {
//         Toast.fire({
//           icon: "error",
//           title: response.data.message,
//         });
//         setRefreshKey((oldKey: any) => oldKey + 1);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleRequestStatus = (event: React.ChangeEvent<HTMLSelectElement>) => {
//     setSelectedStatus(event.target.value);
//   };

//   const onSave = () => {
//     addUploadRequestStatusOfficialInternalLRF();
//   };

//   return (
//     <>
//       <Modal
//         alignModel="center"
//         openModal={openModalStatus}
//         setOpenModal={setopenModalStatus}
//         style={{ width: "300px" }}
//       >
//         <ModalHeader setOpenModal={setopenModalStatus}>Request Status</ModalHeader>
//         <ModalBody>
//           <Select
//             label={"Request Status"}
//             name="Request_Status"
//             options={ListRequestStatus}
//             value={selectedStatus}
//             onChange={handleRequestStatus}
//           />
//         </ModalBody>
//         <div className="flex gap-2 justify-end items-center px-4 pt-4 pb-2 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
//           <Button
//             label={"Save"}
//             type="button"
//             className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
//             onClick={onSave}
//           />
//           <Button
//             label={"Close"}
//             type="button"
//             className="text-white bg-gradient-to-r from-[#ff0000] via-[#ff0000] to-[#ff0000] hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
//             onClick={() => setopenModalStatus(!openModalStatus)}
//           />
//         </div>
//       </Modal>
//     </>
//   );
// };

// export default RequestStatus;
