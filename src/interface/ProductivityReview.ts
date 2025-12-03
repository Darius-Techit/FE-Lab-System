export interface IProductivityReviewFinishGood {
  Lab_Receive_Date?: string;
  Date?: string;
  Machine_Name?: string;
  Machine_No?: string;
  Tester_ID?: string;
  Method_Name?: string;
  Not_Received?: string;
  Received?: string;
  Waiting?: string;
  Testing?: string;
  Done?: string;
  Target?: string;
  Effeciency?: string;
  Not_Yet_Receive?: string;
  Status?: string;
  Test_Condition?: string;
  Risk_Level?: any;
  Not_Yet_Booked?: string
  Warning_Action?: string
}

export const TABLE_HEAD_DETAILS1 = [
  {
    name: "Status",
    state: "Status",
  },
  {
    name: "CR0",
    state: "CR0",
  },
  {
    name: "CR1",
    state: "CR1",
  },
  {
    name: "CR2",
    state: "CR2",
  },
  {
    name: "CS1",
    state: "CS1",
  },
  {
    name: "CS2",
    state: "CS2",
  },
  {
    name: "CS3",
    state: "CS3",
  },
  {
    name: "TRIAL",
    state: "Trial",
  },
  {
    name: "TOTAL",
    state: "ToTal",
  },
];

export const TABLE_HEAD_DETAILS2 = [
  {
    name: "Status",
    state: "Status",
  },
  {
    name: "Lab No",
    state: "Lab_No",
  },
  {
    name: "Model Name",
    state: "Model_Name",
  },
  {
    name: "Model ID",
    state: "Model_ID",
  },
  {
    name: "Article",
    state: "Article",
  },
  {
    name: "Cat.",
    state: "Category",
  },
  {
    name: "Main/Sub",
    state: "Main_Sub",
  },
  {
    name: "BR/CR2 Deadline",
    state: "BR_CR2_Deadline",
  },
  {
    name: "Stage",
    state: "Stage",
  },
  {
    name: "Lab Get Date",
    state: "Lab_Receive_Date",
  },
  {
    name: "Finished Date",
    state: "Finished_Date",
  },
  {
    name: "Test Schedule",
    state: "Test_Schedule",
  },
];


export const TABLE_HEAD1 = [
  { name: "Machine", state: "Machine_Name" },
  { name: "Test Method", state: "Method_Name" },
  { name: "Test Condition", state: "Status" },
  { name: "Loading Rate", state: "Risk_Level" },
  { name: "Sample delivery", state: "" },
  { name: "Target", state: "Target" },
  { name: "Warning action", state: "Warning_action" },
];

export const TABLE_HEAD2 = [
  // { name: "Not Yet Booked", state: "Not_Booked" },
  { name: "Not Yet Received", state: "Not_Received" },
  { name: "Received", state: "Received" },

];

export const TABLE_HEAD_SPEC = [
  { name: "Date (Test Date)", state: "Date" },
  { name: "Machine", state: "Machine_Name" },
  { name: "Machine No.", state: "Machine_No" },
  { name: "Tester", state: "Tester_ID" },
  { name: "Test Method", state: "Method_Name" },
  { name: "Specimen Quantity", state: "" },
  { name: "Target", state: "Target" },
  { name: "Effeciency (%)", state: "Effeciency" },
];

export const TABLE_HEAD_SPECS = [
  { name: "Waiting", state: "Waiting" },
  { name: "Testing", state: "Testing" },
  { name: "Done", state: "Done" },
];


export const TABLE_NotYetBooked = [
  {
    name: "Article",
    state: "Article",
  },
  {
    name: "Model ID",
    state: "Model_ID",
  },
  {
    name: "Model",
    state: "Model_Name",
  },
  {
    name: "BR_Date",
    state: "BR_Date",
  },
  {
    name: "FD",
    state: "FD",
  },

];

export const TABLE_OVERVIEW = [
  { name: "Machine", state: "Machine_Name" },
  { name: "Machine No.", state: "Machine_No" },
  { name: "Tester", state: "Tester_ID" },
  { name: "Test Method", state: "Method_Name" },
  { name: "Specimen Quantity", state: "" },
  { name: "Target", state: "Target" },
  { name: "Effeciency (%)", state: "Effeciency" },
  { name: "Warning", state: "Warning" },
];

export const TABLE_OVERVIEWS = [
  { name: "Waiting", state: "Waiting" },
  { name: "Testing", state: "Testing" },
  { name: "Done", state: "Done" },
];