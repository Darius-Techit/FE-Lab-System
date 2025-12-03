export const USER_MANAGEMENT_TABLE = [
  {
    name: "User ID",
    state: "UserID",
  },
  {
    name: "Name",
    state: "Name",
  },
  {
    name: "Department",
    state: "Department_Name",
  },
  {
    name: "Category",
    state: "Category",
  },
  {
    name: "Permission",
    state: "Permission_Name",
  },
  {
    name: "Leader",
    state: "Leader",
  },
  {
    name: "Manager",
    state: "Manager",
  },
  {
    name: "Is Action",
    state: "IsAction",
  },
  {
    name: "Created by User",
    state: "Created_User",
  },
  {
    name: "Date Recorded by User",
    state: "Dated_User",
  },
];

export const USER_MANAGEMENT_ACTIVE_SORT = {
  sortField: USER_MANAGEMENT_TABLE[0].state,
  sortOrder: "asc",
};
