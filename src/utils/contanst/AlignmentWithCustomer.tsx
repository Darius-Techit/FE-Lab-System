export const ALIGNMENT_WITH_CUSTOMER_TABLE = [
  {
    name: "",
    state: "",
  },
  {
    name: "No",
    state: "No",
  },
  {
    name: "Classification",
    state: "Classification",
  },
  {
    name: "Document Content",
    state: "Document_Content",
  },
  {
    name: "Amendment Content",
    state: "Amendment_Content",
  },
  {
    name: "Product Name",
    state: "Product_Name",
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
    name: "Status",
    state: "Status",
  },
  {
    name: "LO Alignment",
    state: "LO_Alignment",
  },
  {
    name: "Alignment Date",
    state: "Alignment_Date",
  },
  {
    name: "Type",
    state: "Type",
  },
];

export const ALIGNMENT_WITH_CUSTOMER_ACTIVE_SORT = {
  sortField: ALIGNMENT_WITH_CUSTOMER_TABLE[1].state,
  sortOrder: "asc",
};

export const ALIGNMENT_WITH_CUSTOMER_CLASSIFICATION = [
  {
    name: "",
    value: "",
  },
  {
    name: "FGT",
    value: "FGT",
  },
  {
    name: "MATERIAL",
    value: "MATERIAL",
  },
  {
    name: "CT-09",
    value: "CT-09",
  },
  {
    name: "CT-05",
    value: "CT-05",
  },
  {
    name: "CMA",
    value: "CMA",
  },
  {
    name: "CP SYSTEM",
    value: "CP SYSTEM",
  },
  {
    name: "aTP SYSTEM",
    value: "aTP SYSTEM",
  },
  {
    name: "Limted Release",
    value: "Limted Release",
  },
  {
    name: "A-01",
    value: "A-01",
  },
  {
    name: "BR Compliance",
    value: "BR Compliance",
  },
  {
    name: "Others (Can be type)",
    value: "Others (Can be type)",
  },
];

export const ALIGNMENT_WITH_CUSTOMER_STATUS = [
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

export const ALIGNMENT_WITH_CUSTOMER_TYPE = [
  {
    name: "",
    value: "",
  },
  {
    name: "Internal",
    value: "Internal",
  },
  {
    name: "External",
    value: "External",
  },
];

export const ALIGNMENT_WITH_CUSTOMER_TABS = [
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

export const ALIGNMENT_WITH_CUSTOMER_VERSION = [
  {
    name: "New",
    value: "new",
  },
  {
    name: "Old",
    value: "old",
  },
];

export const ALIGNMENT_WITH_CUSTOMER_ATTACHMENT_SORT = [
  {
    name: "Uploaded (newest)",
    value: "desc",
  },
  {
    name: "Uploaded (oldest)",
    value: "asc",
  },
];

export const ALIGNMENT_WITH_CUSTOMER_ATTACHMENT_FILE_TYPES =
  ".xls,.xlsx,.doc,.docx,.ppt,.pptx,.pdf,.msg";
