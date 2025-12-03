export interface IFGTChild {
  id: string;
  Method_Name: string;
  Foot_Direction: string;
  Quantity: number;
}

export interface IFGTForm {
  ID_Test_Type: string;
  Test_Type: string;
  Method: string;
  Product_Level: string;
  Pairs_Quantity: number;
  Method_List: IFGTChild[];
}

export interface IValidationErrors {
  Test_Type?: string;
  Method?: string;
  Product_Level?: string;
  Pairs_Quantity?: string;
  formFGT?: { [key: number]: string[] };
}

export const TestTypeData = [
  {
    name: "",
    value: "",
  },
  {
    name: "Full Test (include FGT-75)",
    value: "Full Test (include FGT-75)",
  },
  {
    name: "Full Test",
    value: "Full Test",
  },
  {
    name: "Color Test",
    value: "Color Test",
  },
  // {
  //   name: "Retest",
  //   value: "Retest",
  // },
  // {
  //   name: "Optional Test",
  //   value: "Optional Test",
  // },
  // {
  //   name: "Trial",
  //   value: "Trial",
  // },
];
