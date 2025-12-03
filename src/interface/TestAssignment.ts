// types.ts
export interface TestItem {
  id: string;
  title: string;
  color?: string;
  status?: string;
}

export interface IMachineCondition {
  Machine_Name: string;
  Machine_No: string;
}

export interface ITestAssignment {
  Lab_Receive_Date: string;
  Machine_Name: string;
  Machine_No: string;
  Method_Name: string;
  Lab_No: string;
  Article: string;
  Stage: string;
  Season: string;
  Test_Type: string;
  CR2_BR_Deadline: string;
  ETC: string;
  ETA?: string;
  Test_Date: string;
  Finished_Date: string;
  Status: string;
  Priority: string;
  Tester_ID: string;
  ID_Register_Test: string;
  ID_Machine_Status: number;
  CheckMultiple: boolean;
}

export interface ICapacity {
  Machine_Name: string;
  Received: string;
  Target: string;
}

export interface ListMachineName {
  value: string;
  name: string;
}

export interface MachineStatus {
  id: number;
  name: string;
}

export interface MachineItem {
  Machine_No: string;
  Machine_Name: string;
  ID_Machine_Status: number | null;
}

export const StatusData = [
  {
    name: "",
    value: "",
  },
  {
    name: "Done",
    value: "Done",
  },
  {
    name: "Testing",
    value: "Testing",
  },
  {
    name: "Waiting",
    value: "Waiting",
  },
];

export const TABLE_CAPACITY = [
  {
    name: "MACHINE",
    value: "Machine_Name"
  },
  {
    name: "CAPACITY",
    value: "Capacity"
  }
]

export const TABLE_BODY = [

  {
    name: "Machine",
    state: "Machine",
  },
  {
    name: "Name",
    state: "Machine_Name",
  },
  {
    name: "No.",
    state: "Machine_No",
  },
  {
    name: "Test Method",
    state: "Method_Name",
  },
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
    name: "Season",
    state: "Season",
  },
  {
    name: "Test Type",
    state: "Test_Type",
  },
  {
    name: "CR2 Deadline/BR",
    state: "CR2_BR_Deadline",
  },
  {
    name: "Lab Received Date",
    state: "Lab_Receive_Date",
  },
  {
    name: "ETC",
    state: "ETC",
  },
  {
    name: "Test Date",
    state: "Test_Date",
  },
  {
    name: "Finished Date",
    state: "Finished_Date",
  },
  {
    name: "Status",
    state: "Status",
  },
  {
    name: "Priority",
    state: "Priority",
  },
  {
    name: "Tester ID",
    state: "Tester_ID",
  },
];

export const TABLE_HEAD_LOG_SHEET1 = [
  {
    name: "",
    state: "CheckMultiple",
  },

  {
    name: "Machine",
    state: "",
  },
  {
    name: "Test Method",
    state: "Method_Name",
  },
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
    name: "Season",
    state: "Season",
  },
  {
    name: "Test Type",
    state: "Test_Type",
  },
  {
    name: "CR2/BR Deadline",
    state: "CR2_BR_Deadline",
  },
  {
    name: "Lab Received Date",
    state: "Lab_Receive_Date",
  },
  {
    name: "ETC",
    state: "ETC",
  },
  {
    name: "Test Date",
    state: "Test_Date",
  },
  {
    name: "Finished Date",
    state: "Finished_Date",
  },
  {
    name: "Status",
    state: "Status",
  },
  {
    name: "Priority",
    state: "Priority",
  },
  {
    name: "Tester ID",
    state: "Tester_ID",
  },
];

export const TABLE_HEAD_LOG_SHEET2 = [
  {
    name: "Name",
    state: "Machine_Name",
  },
  {
    name: "No.",
    state: "Machine_No",
  },
];
