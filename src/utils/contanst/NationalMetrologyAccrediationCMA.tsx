export const NATIONAL_METROLOGY_ACCREDIATION_CMA_TABLE = [
  {
    name: "",
    state: "",
  },
  {
    name: "CMA Code",
    state: "CMA_Code",
  },
  {
    name: "CMA Categories",
    state: "CMA Categories",
  },
  {
    name: "Sport Category/Age Group/Product Type",
    state: "Sport_Category",
  },
  {
    name: "Intended Use",
    state: "Intended_Use",
  },
];

export const NATIONAL_METROLOGY_ACCREDIATION_CMA_ACTIVE_SORT = {
  sortField: NATIONAL_METROLOGY_ACCREDIATION_CMA_TABLE[1].state,
  sortOrder: "asc",
};

export const NATIONAL_METROLOGY_ACCREDIATION_CMA_TABS = [
  {
    display: "English \nVersion New",
    state: "english-version-new",
    permission: [
      import.meta.env.VITE_FD,
      import.meta.env.VITE_LAB,
      import.meta.env.VITE_IT,
    ],
  },
  {
    display: "Chinese \nVersion New",
    state: "chinese-version-new",
    permission: [
      import.meta.env.VITE_FD,
      import.meta.env.VITE_LAB,
      import.meta.env.VITE_IT,
    ],
  },
  {
    display: "English \nVersion Old",
    state: "english-version-old",
    permission: [import.meta.env.VITE_LAB, import.meta.env.VITE_IT],
  },
  {
    display: "Chinese \nVersion Old",
    state: "chinese-version-old",
    permission: [import.meta.env.VITE_LAB, import.meta.env.VITE_IT],
  },
];

export const NATIONAL_METROLOGY_ACCREDIATION_CMA_VERSION = [
  {
    name: "English \nVersion New",
    value: "english-version-new",
  },
  {
    name: "Chinese \nVersion New",
    value: "chinese-version-new",
  },
  {
    name: "English \nVersion Old",
    value: "english-version-old",
  },
  {
    name: "Chinese \nVersion Old",
    value: "chinese-version-old",
  },
];

export const NATIONAL_METROLOGY_ACCREDIATION_CMA_SORT = [
  {
    name: "Uploaded (newest)",
    value: "desc",
  },
  {
    name: "Uploaded (oldest)",
    value: "asc",
  },
];

export const NATIONAL_METROLOGY_ACCREDIATION_CMA_ATTACHMENT_FILE_TYPES =
  ".xls,.xlsx,.doc,.docx,.ppt,.pptx,.pdf,.msg";
