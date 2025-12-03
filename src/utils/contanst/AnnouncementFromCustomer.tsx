export const ANNOUNCEMENT_FROM_CUSTOMER_TABLE = [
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
    name: "Announcement Content",
    state: "Announcement_Content",
  },
  {
    name: "Amendment Announcement",
    state: "Amendment_Announcement",
  },
  {
    name: "Status",
    state: "Status",
  },
  {
    name: "Type",
    state: "Type",
  },
  {
    name: "Announcement Date",
    state: "Announcement_Date",
  },
];

export const ANNOUNCEMENT_FROM_CUSTOMER_ACTIVE_SORT = {
  sortField: ANNOUNCEMENT_FROM_CUSTOMER_TABLE[1].state,
  sortOrder: "asc",
};

export const ANNOUNCEMENT_FROM_CUSTOMER_CLASSIFICATION = [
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
    name: "AUDIT",
    value: "AUDIT",
  },
  {
    name: "BIS",
    value: "BIS",
  },
  {
    name: "BR Compliance",
    value: "BR Compliance",
  },
  {
    name: "A-01",
    value: "A-01",
  },
  {
    name: "Others (Can be type)",
    value: "Others (Can be type)",
  },
];

export const ANNOUNCEMENT_FROM_CUSTOMER_STATUS = [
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

export const ANNOUNCEMENT_FROM_CUSTOMER_TYPE = [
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

export const ANNOUNCEMENT_FROM_CUSTOMER_TABS = [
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

export const ANNOUNCEMENT_FROM_CUSTOMER_VERSION = [
  {
    name: "New",
    value: "new",
  },
  {
    name: "Old",
    value: "old",
  },
];

export const ANNOUNCEMENT_FROM_CUSTOMER_ATTACHMENT_SORT = [
  {
    name: "Uploaded (newest)",
    value: "desc",
  },
  {
    name: "Uploaded (oldest)",
    value: "asc",
  },
];

export const ANNOUNCEMENT_FROM_CUSTOMER_ATTACHMENT_FILE_TYPES =
  ".xls,.xlsx,.doc,.docx,.ppt,.pptx,.pdf,.msg";
