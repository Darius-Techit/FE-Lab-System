export interface IRegisterTest {
  ID_Register_Test: string;
  Season: string;
  Article: string;
  Lab_No: string;
  Stage: string;
  Product_Level: string;
  Form_Type: string;
  Size: string;
  ID_Test_Type: string;
  Test_Type: string;
  Buffer_Rate: string;
  Booking_Date: string;
  Lab_Receive_Date: string;
  Date_Gap: string;
  ETA: string;
  Test_Result: string;
  Failed_Item: string;
  Delivery_Status: string;
  ATP_Date: string;
  Lab_Decision: string;
  FD_Decision_Retest: string;
  FD_Decision_Internal_LR: string;
  FD_Decision_Official_LR: string;
  FD_Decision_Retest_Next_Stage: string;
  FD_Decision_CMA_Risky_List: string;
  FD_Decision_Factory_Disclaimer: string;
  FD_Decision_Pass_First: string;
  Fast_Track: string;
  Lab_Comment: string;
  Lab_Remark: string;
  Attachment: string;
  Attachment_Name: string;
  Staff_Comment: string;
  Staff_ID: string;
  Staff: string;
  Lab_Receive_ID: string;
  Lab_Name: string;
  Case_Status: string;
  Category: string;
  Construction_Type: string;
  Division: string;
  Dev_Type: string;
  Dropped: string | boolean;
  Main_Sub: string;

}

export interface IRegisterTestArticleList {
  Booking_Date: string;
  ID_Register_Test: string;
  Delivery_Status: string;
  Season: string;
  Material_Way_ID: string;
  Article: string;
  Form_Type: string;
  Lab_No: string;
  Size: string;
  ID_Test_Type: string;
  Test_Type: string;
  Comment: string;
}

export interface IRegisterTestMainArtList {
  ID_Register_Test: string;
  Delivery_Status: string;
  Season: string;
  MaterialWay: string;
  Article: string;
  Model_ID: string;
  Form_Type: string;
  Lab_No: string;
  Size: string;
  Stage: string;
  ID_Test_Type: string;
  Test_Type: string;
  Comment: string;
  Code: string;
  Test_Status: string;
  Product_Level: string;
  DEVCODE: string;
  Main_Sub: string;
  Report_Finished_Date: string;
}

export const listTestStatus = [
  { label: "Booking", value: "Booking" },
  { label: "Return", value: "Return" },
  { label: "Waiting for delivery", value: "Waiting for delivery" },
  { label: "Waiting for confirm", value: "Waiting for confirm" },
  { label: "Testing", value: "Testing" },
  { label: "Completed", value: "Completed" },
  { label: "Receiving", value: "Receiving" },
];

export const listCaseStatus = [
  { value: "", name: "" },
  { value: "Solving", name: "Solving" },
  { value: "Decided", name: "Decided" },
  { value: "Request to cancel", name: "Request to cancel" },
  { value: "Cancelled", name: "Cancelled" },
];

export const TABLE_HEAD_ARTICLE = [
  {
    name: "Booking Date",
    state: "Booking_Date",
  },
  {
    name: "Form Type",
    state: "Form_Type",
  },
  {
    name: "Article",
    state: "Article",
  },
  {
    name: "Season",
    state: "Season",
  },
  {
    name: "Mat.Way ID",
    state: "Material_Way_ID",
  },
  {
    name: "Size",
    state: "Size",
  },
  {
    name: "Test Type",
    state: "Test_Type",
  },
  {
    name: "FD Comment",
    state: "FD_Comment",
  },
];

export const TABLE_HEAD_MAIN_ART = [
  {
    name: "Lab No",
    state: "Lab_No",
  },
  {
    name: "Form Type",
    state: "Form_Type",
  },
  {
    name: "Article",
    state: "Article",
  },
  {
    name: "Model ID",
    state: "Model_ID",
  },
  {
    name: "Season",
    state: "Season",
  },
  {
    name: "Stage",
    state: "Stage",
  },
  {
    name: "Mat.Way ID",
    state: "MaterialWay",
  },
  {
    name: "Size",
    state: "Size",
  },
  {
    name: "Test Type",
    state: "Test_Type",
  },
  {
    name: "Product Level",
    state: "Product_Level",
  },
  {
    name: "Dev",
    state: "DEVCODE",
  },
  {
    name: "Main Art",
    state: "Main_Sub",
  },
  {
    name: "Code",
    state: "Code",
  },
  {
    name: "Test Result",
    state: "Test_Status",
  },
  {
    name: "Report Finished Date",
    state: "Report_Finished_Date",
  },
];

export const TABLE_HEAD = [
  {
    name: "Lab No",
    state: "Lab_No",
  },
  {
    name: "Article",
    state: "Article",
  },
  {
    name: "Stage",
    state: "Stage",
  },
  {
    name: "Size",
    state: "Size",
  },
  {
    name: "Main/Sub Art",
    state: "Main_Sub",
  },
  {
    name: "Dev",
    state: "Dev_Type",
  },
  {
    name: "Product Level",
    state: "Product_Level",
  },
  {
    name: "Form Type",
    state: "Form_Type",
  },
  {
    name: "Test Type",
    state: "Test_Type",
  },
  {
    name: "Booking Date",
    state: "Booking_Date",
  },
  {
    name: "Lab Receive Date",
    state: "Lab_Receive_Date",
  },
  {
    name: "Date Gap",
    state: "Date_Gap",
  },
  {
    name: "ETA",
    state: "ETA",
  },
  {
    name: "Test Result",
    state: "Test_Result",
  },
  {
    name: "Test Status",
    state: "Delivery_Status",
    width: "95px",
  },
  {
    name: "ATP Date",
    state: "ATP_Date",
  },
  {
    name: "Fail Item",
    state: "Failed_Item",
  },
  {
    name: "FD Decision",
    state: "FD_Decision",
  },
  {
    name: "Lab Decision",
    state: "Lab_Decision",
  },
  {
    name: "Fast Track",
    state: "Fast_Track",
  },
  {
    name: "Case Status",
    state: "Case_Status",
  },
  // {
  //   name: "Attachment",
  //   state: "Attachment",
  // },
  {
    name: "Sender comment",
    state: "Staff_Comment",
  },
  {
    name: "Lab Comment",
    state: "Lab_Comment",
  },
  {
    name: "Remark",
    state: "Lab_Remark",
  },
  {
    name: "Staff ID",
    state: "Staff_ID",
  },
  {
    name: "Staff",
    state: "Staff",
  },
  {
    name: "Lab ID",
    state: "Lab_Receive_ID",
  },
  {
    name: "Lab Name",
    state: "Lab_Name",
  },
];

export const TABLE_HEAD_HISTORY_COMMENT = [
  {
    name: "Lab No",
    state: "Lab_No",
  },
  {
    name: "Department Name",
    state: "Department_Name",
  },
  {
    name: "Status",
    state: "Status",
  },
  {
    name: "Comment",
    state: "Comment",
  },
  {
    name: "Created User",
    state: "Created_User",
  },
  {
    name: "Dated User",
    state: "Dated_User",
  },
];

export const listStageData = [
  {
    label: "CR0",
    value: "CR0",
  },
  {
    label: "CR1",
    value: "CR1",
  },
  {
    label: "CR2",
    value: "CR2",
  },
  {
    label: "CS1",
    value: "CS1",
  },
  {
    label: "CS2",
    value: "CS2",
  },
  {
    label: "CS3",
    value: "CS3",
  },
  {
    label: "Trial",
    value: "Trial",
  },
  {
    label: "SMU",
    value: "SMU",
  },
  {
    label: "PMO (CS1)",
    value: "PMO (CS1)",
  },
  {
    label: "PMO (SMU)",
    value: "PMO (SMU)",
  },
];
export const StageData = [
  {
    name: "",
    value: "",
  },
  {
    name: "CR0",
    value: "CR0",
  },
  {
    name: "CR1",
    value: "CR1",
  },
  {
    name: "CR2",
    value: "CR2",
  },
  {
    name: "CS1",
    value: "CS1",
  },
  {
    name: "CS2",
    value: "CS2",
  },
  {
    name: "CS3",
    value: "CS3",
  },
  {
    name: "Trial",
    value: "Trial",
  },
  {
    name: "SMU",
    value: "SMU",
  },
  {
    name: "PMO (CS1)",
    value: "PMO (CS1)",
  },
  {
    name: "PMO (SMU)",
    value: "PMO (SMU)",
  },
];

export const StageFDData = [
  {
    name: "",
    value: "",
  },
  {
    name: "CR0",
    value: "CR0",
  },
  {
    name: "CR1",
    value: "CR1",
  },
  {
    name: "CR2",
    value: "CR2",
  },
  {
    name: "CS1",
    value: "CS1",
  },
  {
    name: "CS2",
    value: "CS2",
  },
  {
    name: "CS3",
    value: "CS3",
  },
  {
    name: "Trial",
    value: "Trial",
  },
  {
    name: "SMU",
    value: "SMU",
  },
  {
    name: "PMO (CS1)",
    value: "PMO (CS1)",
  },
  {
    name: "PMO (SMU)",
    value: "PMO (SMU)",
  },
];

export const FormTypeData = [
  {
    name: "",
    value: "",
  },
  {
    name: "FGT",
    value: "FGT",
  },
  {
    name: "CT09",
    value: "CT09",
  },
  {
    name: "CMA",
    value: "CMA",
  },
];

export const SizeData = [
  {
    name: "",
    value: "",
  },
  {
    name: "5.5K",
    value: "5.5K",
  },
  {
    name: "11.5K",
    value: "11.5K",
  },
  {
    name: "3UK",
    value: "3UK",
  },
  {
    name: "5.5UK",
    value: "5.5UK",
  },
  {
    name: "8.5UK",
    value: "8.5UK",
  },
  {
    name: "10.5UK",
    value: "10.5UK",
  },
  {
    name: "12.5UK",
    value: "12.5UK",
  },
];

export const CaseStatus = (item: string) => {
  switch (item) {
    case "Solving":
      return "text-yellow-600";
    case "Decided":
      return "text-green-400";
    case "Request to cancel":
      return "text-red-600";
    case "Cancelled":
      return "";
    default:
      return "";
  }
};
