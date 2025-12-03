export const FORM_TYPE = ["FGT", "CMA", "CT09"];

export const CATEGORY_LIST = [
  { value: "", name: "" },
  { value: "BB", name: "BB" },
  { value: "CC&P", name: "CC&P" },
  { value: "Original", name: "Original" },
  { value: "Originals-CCV", name: "Originals-CCV" },
  { value: "Skateboarding", name: "Skateboarding" },
  { value: "SPORTSWEAR", name: "SPORTSWEAR" },
  { value: "SPSP", name: "SPSP" },
];

export const REGISTER_FILTER = {
  Article: "",
  Cartoon_No: "",
  Category: "",
  Estimate_Destroy_Year: "",
  Estimate_Destroy_Month: "",
  FD_Name: "",
  Form_Type: "",
  Hide_Dropped: true,
  Hide_LookSee: true,
  Hide_Transfer: true,
  Destroy: "",
  Lab_No: "",
  Season: "",
  Test_Type: "",
};

export const MONTH_REGISTER_FILTER = [
  {
    name: "",
    value: "",
  },
  {
    name: "01",
    value: "01",
  },
  {
    name: "02",
    value: "02",
  },
  {
    name: "03",
    value: "03",
  },
  {
    name: "04",
    value: "04",
  },
  {
    name: "05",
    value: "05",
  },
  {
    name: "06",
    value: "06",
  },
  {
    name: "07",
    value: "07",
  },
  {
    name: "08",
    value: "08",
  },
  {
    name: "09",
    value: "09",
  },
  {
    name: "10",
    value: "10",
  },
  {
    name: "11",
    value: "11",
  },
  {
    name: "12",
    value: "12",
  },
];

export const HIDE_DESTROY_FILTER = [
  {
    name: "Hide Destroy",
    value: "Hide_Destroy",
  },
  {
    name: "Only Destroy",
    value: "Only_Destroy",
  },
];

export const REGISTER_TABLE = [
  {
    name: "Lab No",
    state: "Lab_No",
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
    name: "Model Name",
    state: "Model_Name",
  },
  {
    name: "Article",
    state: "Article",
  },
  { name: "Test Type", state: "Test_Type" },
  {
    name: "Product Level",
    state: "Product_Level",
  },
  {
    name: "BR Date",
    state: "BR_Date",
  },
  {
    name: "Cartoon No.",
    state: "Cartoon_No",
  },
  {
    name: "Total Testing Quantity \n(Pieces)",
    state: "Total_Testing_Quantity",
  },
  { name: "Total Borrow Quantity \n(Pieces)", state: "Total_Borrow_Quantity" },
  { name: "Stock Quantity \n(Pieces)", state: "Total_Stock_Quantity" },
  { name: "Destroy", state: "Destroy" },
  { name: "Estimate Destroy Date", state: "Estimate_Destroy_Date" },
  { name: "Remark", state: "Remark" },
];

export const REGISTER_ACTIVE_SORT = {
  sortField: REGISTER_TABLE[0].state,
  sortOrder: "asc",
};

export const REGISTER_LAB_CONFIRM_BELL_TABLE = [
  {
    name: "Lab No",
    state: "Lab_No",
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
    name: "Size",
    state: "Size",
  },
  {
    name: "Test Type",
    state: "Test_Type",
  },
  {
    name: "Register Borrow Date",
    state: "FD_Dated",
  },
  {
    name: "ETD Take Sample",
    state: "ETD_Take_Sample",
  },
];

export const REGISTER_LAB_CONFIRM_BELL_ACTIVE_SORT = {
  sortField: REGISTER_LAB_CONFIRM_BELL_TABLE[0].state,
  sortOrder: "asc",
};

export const REGISTER_LAB_CONFIRM_BELL_CONFIRM_LAB = [
  {
    name: "",
    value: "",
  },
  {
    name: "Confirm",
    value: "Confirm",
  },
  {
    name: "Return",
    value: "Return",
  },
  {
    name: "Cancel",
    value: "Cancel",
  },
];

export const REGISTER_BORROW_TABLE = [
  {
    name: "Lab No",
    state: "Lab_No",
  },
  {
    name: "Borrow Date",
    state: "Borrow_Date",
  },
  {
    name: "Return Date",
    state: "Return_Date",
  },
  {
    name: "Date Gap",
    state: "Date_Gap",
  },
  {
    name: "Total Testing Quantity \n(Pieces)",
    state: "Total_Testing_Quantity",
  },
  {
    name: "Total Borrow Quantity \n(Pieces)",
    state: "Total_Borrow_Quantity",
  },
  {
    name: "Stock Quantity \n(Pieces)",
    state: "Total_Stock_Quantity",
  },
  {
    name: "Lab Status",
    state: "Lab_Status",
  },
  {
    name: "Borrow Status",
    state: "Borrow_Status",
  },
  {
    name: "Return Status",
    state: "Return_Status",
  },
  {
    name: "Staff ID",
    state: "Staff_ID",
  },
  {
    name: "Dept",
    state: "Dept",
  },
  {
    name: "Lab ID",
    state: "Lab_ID",
  },
  {
    name: "Lab Name",
    state: "Lab_Name",
  },
  {
    name: "Borrow Test Method",
    state: "Borrow_Test_Method",
  },
];

export const REGISTER_LAB_CONFIRM_DESTROY_TABLE = [
  {
    name: "Lab No",
    state: "Lab_No",
  },
  {
    name: "Form Type",
    state: "Form_Type",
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
    name: "Model Name",
    state: "Model_Name",
  },
  {
    name: "Article",
    state: "Article",
  },
  {
    name: "Size",
    state: "Size",
  },
  {
    name: "Total Testing Quantity",
    state: "Total_Testing_Quantity",
  },
  {
    name: "Total Borrow Quantity",
    state: "Total_Borrow_Quantity",
  },
  {
    name: "Stock Quantity",
    state: "Total_Stock_Quantity",
  },
];

export const REGISTER_LAB_CONFIRM_DESTROY_ACTIVE_SORT = {
  sortField: REGISTER_LAB_CONFIRM_DESTROY_TABLE[0].state,
  sortOrder: "asc",
};

export const REGISTER_LAB_CONFIRM_DESTROY_LAB_STATUS = [
  {
    name: "",
    value: "",
  },
  {
    name: "Confirm",
    value: "Confirm",
  },
  {
    name: "Return",
    value: "Return",
  },
  {
    name: "Cancel",
    value: "Cancel",
  },
];
