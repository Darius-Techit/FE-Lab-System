export const NATIONAL_METROLOGY_ACCREDIATION_BIS_TABLE = [
  {
    name: "",
    state: "",
  },
  {
    name: "Is Code",
    state: "Is_Code",
  },
  {
    name: "Indian Standard",
    state: "Indian_Standard",
  },
  {
    name: "ISO",
    state: "ISO",
  },
  {
    name: "Shoe Type",
    state: "Shoe_Type",
  },
  {
    name: "Reaffirmed Year",
    state: "Reaffiremd_Year",
  },
  {
    name: "No. of Amendments",
    state: "No_Of_Amendments",
  },
  {
    name: "Status",
    state: "Status",
  },
];

export const NATIONAL_METROLOGY_ACCREDIATION_BIS_ACTIVE_SORT = {
  sortField: NATIONAL_METROLOGY_ACCREDIATION_BIS_TABLE[1].state,
  sortOrder: "asc",
};

export const NATIONAL_METROLOGY_ACCREDIATION_BIS_TABS = [
  {
    display: "New",
    state: "new",
    permission: [
      import.meta.env.VITE_FD,
      import.meta.env.VITE_LAB,
      import.meta.env.VITE_IT,
    ],
  },
  {
    display: "Old",
    state: "old",
    permission: [import.meta.env.VITE_LAB, import.meta.env.VITE_IT],
  },
];

export const NATIONAL_METROLOGY_ACCREDIATION_BIS_VERSION = [
  {
    name: "New",
    value: "new",
  },
  {
    name: "Old",
    value: "old",
  },
];

export const NATIONAL_METROLOGY_ACCREDIATION_BIS_SORT = [
  {
    name: "Uploaded (newest)",
    value: "desc",
  },
  {
    name: "Uploaded (oldest)",
    value: "asc",
  },
];

export const NATIONAL_METROLOGY_ACCREDIATION_BIS_TYPE_DATE = [
  {
    name: "",
    value: "",
  },
  {
    name: "Year",
    value: "year",
  },
  {
    name: "Year-Month",
    value: "year-month",
  },
  {
    name: "Year-Month-Day",
    value: "year-month-day",
  },
];

export const NATIONAL_METROLOGY_ACCREDIATION_BIS_STATUS = [
  {
    name: "",
    value: "",
  },
  {
    name: "Active",
    value: "Active",
  },
  {
    name: "In-Active",
    value: "In-Active",
  },
];

export const NATIONAL_METROLOGY_ACCREDIATION_BIS_ATTACHMENT_FILE_TYPES =
  ".xls,.xlsx,.doc,.docx,.ppt,.pptx,.pdf,.msg";
