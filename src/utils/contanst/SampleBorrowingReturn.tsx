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

export const STAGE_LIST = [
  {
    name: "Trial",
    checked: true,
  },
  {
    name: "CS2",
    checked: true,
  },
  {
    name: "CS3",
    checked: true,
  },
];

export const REGISTER_RETURN_TABLE = [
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
    name: "Article",
    state: "Article",
  },
  {
    name: "Category",
    state: "Category",
  },
  {
    name: "Model Name",
    state: "Model_Name",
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
    name: "BR Date",
    state: "BR_Date",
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
    name: "Test Status",
    state: "Test_Status",
  },
  {
    name: "Lab Status",
    state: "Lab_Status",
  },
  {
    name: "Lab Comment",
    state: "Lab_Comment",
  },
  {
    name: "Return Status",
    state: "Return_Status",
  },
  {
    name: "Return Date",
    state: "Return_Date",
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
    name: "Staff Name",
    state: "Staff_Name",
  },
  {
    name: "Lab ID",
    state: "Lab_ID",
  },
  {
    name: "Lab Name",
    state: "Lab_Name",
  },
];

export const REGISTER_RETURN_ACTIVE_SORT = {
  sortField: REGISTER_RETURN_TABLE[0].state,
  sortOrder: "asc",
};

export const RETURN_LAB_CONFIRM_BELL_TABLE = [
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
    name: "Requested Take Back Date",
    state: "Requested Take Back Date",
  },
];

export const RETURN_LAB_CONFIRM_BELL_ACTIVE_SORT = {
  sortField: RETURN_LAB_CONFIRM_BELL_TABLE[0].state,
  sortOrder: "asc",
};

export const RETURN_LAB_CONFIRM_BELL_CONFIRM_LAB = [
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
];
