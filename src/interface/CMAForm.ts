export interface ICMAChild {
  id: string;
  Method_Name: string;
  Foot_Direction: string;
  Quantity?: number;
}

export interface ICMAForm {
  ID_Test_Type: string;
  Test_Type: string;
  Code: string;
  Pairs_Quantity: number;
  Method_List: ICMAChild[];
}

export interface IValidationErrorsCMA {
  Test_Type?: string;
  Code?: string;
  Pairs_Quantity?: string;
  formCMA?: { [key: number]: string[] };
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
    name: "Full Test with 1st time testing for new tooling",
    value: "Full Test with 1st time testing for new tooling",
  },
  {
    name: "Full Test with EVA + RB ( 2 materials )",
    value: "Full Test with EVA + RB ( 2 materials )",
  },
  {
    name: "Full Test with EVA or RB ( Only 1 material )",
    value: "Full Test with EVA or RB ( Only 1 material )",
  },
  {
    name: "Sub. Article for extra CMA flexing test",
    value: "Sub. Article for extra CMA flexing test",
  },
  {
    name: "Color Test",
    value: "Color Test",
  },
];
