export const FOOTWEAR_STANDARD_TABLE = [
  {
    name: "",
    state: "",
  },
  {
    name: "Document ID",
    state: "Document_ID",
  },
  {
    name: "CTQ Classification",
    state: "CTQ_Classification",
  },
  {
    name: "Old Code",
    state: "Old_Code",
  },
  {
    name: "Document Content",
    state: "Document Content",
  },
  {
    name: "Version",
    state: "Version",
  },
  {
    name: "Status",
    state: "Status",
  },
  {
    name: "Latest Updated Date",
    state: "Latest_Updated_Date",
  },
  {
    name: "Updated Contents",
    state: "Updated_Contents",
  },
  {
    name: "Modified By",
    state: "Modified_By",
  },
  {
    name: "Modified",
    state: "Modified",
  },
  {
    name: "Created By",
    state: "Created_By",
  },
  {
    name: "Doublicate",
    state: "Doublicate",
  },
];

export const FOOTWEAR_STANDARD_ACTIVE_SORT = {
  sortField: FOOTWEAR_STANDARD_TABLE[1].state,
  sortOrder: "asc",
};

export const FOOTWEAR_STANDARD_TABS = [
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
  {
    display: "Vietnamese\nVersion New",
    state: "vietnamese version new",
    permission: [import.meta.env.VITE_LAB, import.meta.env.VITE_IT],
  },
  {
    display: "Vietnamese\nVersion Old",
    state: "vietnamese version old",
    permission: [import.meta.env.VITE_LAB, import.meta.env.VITE_IT],
  },
];

export const FOOTWEAR_STANDARD_VERSION = [
  {
    name: "New",
    value: "new",
  },
  {
    name: "Old",
    value: "old",
  },
  {
    name: "Vietnamese Version New",
    state: "vietnamese version new",
  },
  {
    name: "Vietnamese Version Old",
    state: "vietnamese version old",
  },
];

export const FOOTWEAR_STANDARD_ATTACHMENT_SORT = [
  {
    name: "Uploaded (newest)",
    value: "desc",
  },
  {
    name: "Uploaded (oldest)",
    value: "asc",
  },
];

export const FOOTWEAR_STANDARD_ATTACHMENT_FILE_TYPES =
  ".xls,.xlsx,.doc,.docx,.ppt,.pptx,.pdf";
