export interface ICT09Child {
  id: string;
  Method_Name: string;
  Foot_Direction: string;
  Quantity: number;
}

export interface ICT09Form {
  ID_Test_Type: string;
  Test_Type: string;
  Pairs_Quantity: number;
  Method_List: ICT09Child[];
}

export interface IValidationErrorsCT09 {
  Test_Type?: string;
  Pairs_Quantity?: string;
  formCT09?: { [key: number]: string[] };
}

export const TestTypeData = [
  {
    name: "",
    value: "",
  },
  {
    name: "Full Test",
    value: "Full Test",
  },
  {
    name: "Color Test",
    value: "Color Test",
  },
];
