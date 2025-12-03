export interface ICMATestResultChild {
  Code: string;
  ID_Code: string;
  Number: number;
  Number_Report: number;
  ID_Test: string;
  Foot: string;
  Standard_Requirement: string;
  Extra_10_Requirement: string;
  Extra_20_Requirement: string;
  Result: string;
  Standard_Requirement_Result: string;
  Extra_10_Requirement_Result: string;
  Extra_20_Requirement_Result: string;
  Comment: string;
  Evaluation: string;
  Method_Name: string;
  Lab_No?: string;
}

export interface ICMATestResult {
  Code: string;
  ID_Code: string;
  Method_Name: string;
  Number: number;
  Note?: string;
  Name_Code: string;
  Lab_No?: string;
  Test_Result_Child: ICMATestResultChild[];
}

export interface IRegisterTestCMA {
  ID_Register_Test: string;
  Model_Name: string;
  Code: string;
  Article: string;
  Category: string;
  Season: string;
  Product_Level: string;
  Stage: string;
  Size: string;
  Production_Line: string;
  Lab_Receive_Date: string;
  Production_Month: string;
  Report_Finished_Date: string;
  PO_Number: string;
  Tester: string;
  Lab_No: string;
  Final_Status: string;
  Comment: string;
  Confirm_Lab_Manager: string;
  Confirm_Lab_Leader: string;
  Confirm_Team_Leader: string;
  Date_Lab_Sign1: string;
  Date_Lab_Sign2: string;
}

export const getNameCMA = (code: string) => {
  switch (code) {
    case "GB/T 15107-2013":
      return "Athletic footwear GB/T 15107-2013";
    case "QB/T 4331-2021":
      return "Children's athletic QB/T 4331-2021";
    case "ADSZ 014-2022":
      return "Fashion Shoe Q/320500 ADSZ 014-2022";
    case "GB/T 24152-2018":
      return "Sport footwear for basketball and vollyeyball GB/T 24152-2018";
    case "HG/T 4905-2016":
      return "Tennis shoes HG/T 4905 - 2016";
    case "ADSZ 081-2023":
      return "Vulcanized shoe Q/320500 ADSZ 081 - 2023";
  }
};

//HGT49052016
export const standardStatusResultHGT49052016 = (
  idForm: string,
  idCode: string,
  result: string
) => {
  if (idForm === "HG/T 4905-2016" && idCode === "GB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 25 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "GB/T 9867-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 120 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "QB/T 2882-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 2 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "HG/T 3689-2014") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 4 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "HG/T 3780-2005") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 0.7 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  }
};

export const extra10RequirementResultHGT49052016 = (
  idForm: string,
  idCode: string,
  result: string
) => {
  if (idForm === "HG/T 4905-2016" && idCode === "GB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 27.5 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "GB/T 9867-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 132 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "QB/T 2882-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "HG/T 3689-2014") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "HG/T 3780-2005") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 0.77 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  }
};

export const extra20RequirementResultHGT49052016 = (
  idForm: string,
  idCode: string,
  result: string
) => {
  if (idForm === "HG/T 4905-2016" && idCode === "GB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 30 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "GB/T 9867-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 144 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "QB/T 2882-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 3 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "HG/T 3689-2014") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 4 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "HG/T 4905-2016" && idCode === "HG/T 3780-2005") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 0.8 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  }
};

export const commentHGT49052016 = (
  idForm: string,
  idCode: string,
) => {
  if (idForm === "HG/T 4905-2016" && idCode === "GB/T 21396-2008") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Due to shoe construction",
        value: "Due to shoe construction",
      },
      {
        name: "POOR FORCE",
        value: "POOR FORCE",
      },
      {
        name: "DRIED CEMENT",
        value: "DRIED CEMENT",
      },
      {
        name: "DAMAGE MATERIAL",
        value: "DAMAGE MATERIAL",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "HG/T 4905-2016" && idCode === "GB/T 9867-2008") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE",
        value: "THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "HG/T 4905-2016" && idCode === "QB/T 2882-2007") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "White color",
        value: "White color",
      },
      {
        name: "Color migration",
        value: "Color migration",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "HG/T 4905-2016" && idCode === "HG/T 3689-2014") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "White color",
        value: "White color",
      },
      {
        name: "Yellowing",
        value: "Yellowing",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "HG/T 4905-2016" && idCode === "HG/T 3780-2005") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Refer Report No.",
        value: "Refer Report No.",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else {
    return [
      {
        name: "",
        value: ""
      },
      {
        name: "Other",
        value: "Other"
      }
    ]
  }
};
export const checkcommentHGT49052016 = (comment: string) => {
  switch (comment) {
    case 'THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE':
    case 'Other':
    case 'Refer Report No.':
      return true;
    default:
      return false;
  }
}

//GBT241522018
export const standardStatusResultGBT241522018 = (
  idForm: string,
  idCode: string,
  foot: string,
  result: string
) => {
  if (idForm === "GB/T 24152-2018" && idCode === "BS/T Strength") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 30 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "HG/T 2871-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "Outsole 24152-2018") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 100 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "GB/T 24152-2018 4.8") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 300 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "GB/T 24129-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "HG/T 3780-2005") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 0.7 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 24152-2018" &&
    idCode === "GB/T 30907" &&
    foot === "Forward heel"
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 38 ? "" : "";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 24152-2018" &&
    idCode === "GB/T 30907" &&
    foot === "Backward heel"
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 18 ? "" : "";
    } else {
      return " ";
    }
  }
};

export const extra10RequirementResultGBT241522018 = (
  idForm: string,
  idCode: string,
  foot: string,
  result: string
) => {
  if (idForm === "GB/T 24152-2018" && idCode === "BS/T Strength") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 33 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "HG/T 2871-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "Outsole 24152-2018") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 90 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "GB/T 24152-2018 4.8") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 330 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "GB/T 24129-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "HG/T 3780-2005") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 0.77 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 24152-2018" &&
    idCode === "GB/T 30907" &&
    foot === "Forward heel"
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 34.2 ? "" : "";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 24152-2018" &&
    idCode === "GB/T 30907" &&
    foot === "Backward heel"
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 16.2 ? "" : "";
    } else {
      return " ";
    }
  }
};

export const extra20RequirementResultGBT241522018 = (
  idForm: string,
  idCode: string,
  foot: string,
  result: string
) => {
  if (idForm === "GB/T 24152-2018" && idCode === "BS/T Strength") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 36 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "HG/T 2871-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "Outsole 24152-2018") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 80 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "GB/T 24152-2018 4.8") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 360 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "GB/T 24129-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 24152-2018" && idCode === "HG/T 3780-2005") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 0.84 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 24152-2018" &&
    idCode === "GB/T 30907" &&
    foot === "Forward heel"
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 30.4 ? "" : "";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 24152-2018" &&
    idCode === "GB/T 30907" &&
    foot === "Backward heel"
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 14.4 ? "" : "";
    } else {
      return " ";
    }
  }
};

export const commentGBT241522018 = (
  idForm: string,
  idCode: string,
  number_report: number
) => {
  if (idForm === "GB/T 24152-2018" && idCode === "BS/T Strength") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Due to shoe construction",
        value: "Due to shoe construction",
      },
      {
        name: "POOR FORCE",
        value: "POOR FORCE",
      },
      {
        name: "DRIED CEMENT",
        value: "DRIED CEMENT",
      },
      {
        name: "DAMAGE MATERIAL",
        value: "DAMAGE MATERIAL",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "GB/T 24152-2018" && idCode === "HG/T 2871-2008") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "THE FLEXING ANGEL IS AT A FORCE OF 30N",
        value: "THE FLEXING ANGEL IS AT A FORCE OF 30N",
      },
      {
        name: "The thickness of flexing area of the soles (28mm) more than 25mm",
        value: "The thickness of flexing area of the soles (28mm) more than 25mm",
      },
      {
        name: "DAMAGE",
        value: "DAMAGE",
      },
      {
        name: "DELAMINATION",
        value: "DELAMINATION",
      },
      {
        name: "BONDING GAP",
        value: "BONDING GAP",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "GB/T 24152-2018" && idCode === "Outsole 24152-2018") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE",
        value: "THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "GB/T 24152-2018" && idCode === "GB/T 24152-2018 4.8") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Refer FGT-08",
        value: "Refer FGT-08",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "GB/T 24152-2018" && idCode === "GB/T 24129-2008") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Refer FGT-68",
        value: "Refer FGT-68",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "GB/T 24152-2018" && idCode === "HG/T 3780-2005" && number_report === 1) {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Refer Report No.",
        value: "Refer Report No.",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "GB/T 24152-2018" && idCode === "GB/T 30907" && number_report === 1) {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Refer Report No.",
        value: "Refer Report No.",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else {
    return [
      {
        name: "",
        value: ""
      },
      {
        name: "Other",
        value: "Other"
      }
    ]
  }
};

export const checkcommentGBT241522018 = (comment: string) => {
  switch (comment) {
    case 'THE FLEXING ANGEL IS AT A FORCE OF 30N':
    case 'THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE':
    case 'Other':
    case 'Refer Report No.':
      return true;
    default:
      return false;
  }
}

//GBT151072013
export const standardStatusResultGBT151072013 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.3-1" || idtest === "GBT15107-GBT3903.3-2")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 45 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.3-3" || idtest === "GBT15107-GBT3903.3-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 70 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 15107-2013" && idCode === "GB/T 3903.1-2017") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.2-1" || idtest === "GBT15107-GBT3903.2-2")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 12 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.2-3" || idtest === "GBT15107-GBT3903.2-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 14 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 15107-2013" && idCode === "QB/T 2886-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 20 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 15107-2013" && idCode === "GB/T 24129-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 15107-2013" && idCode === "QB/T 2882-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  }
};

export const extra10RequirementResultGBT151072013 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.3-1" || idtest === "GBT15107-GBT3903.3-2")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 49.5 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.3-3" || idtest === "GBT15107-GBT3903.3-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 77 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 15107-2013" && idCode === "GB/T 3903.1-2017") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.2-1" || idtest === "GBT15107-GBT3903.2-2")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 10.8 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.2-3" || idtest === "GBT15107-GBT3903.2-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 12.6 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 15107-2013" && idCode === "QB/T 2886-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 22 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 15107-2013" && idCode === "QB/T 2882-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  }
};

export const extra20RequirementResultGBT151072013 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.3-1" || idtest === "GBT15107-GBT3903.3-2")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 54 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.3-3" || idtest === "GBT15107-GBT3903.3-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 84 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 15107-2013" && idCode === "GB/T 3903.1-2017") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.2-1" || idtest === "GBT15107-GBT3903.2-2")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 9.6 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "GB/T 15107-2013" &&
    (idtest === "GBT15107-GBT3903.2-3" || idtest === "GBT15107-GBT3903.2-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 11.2 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 15107-2013" && idCode === "QB/T 2886-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 24 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "GB/T 15107-2013" && idCode === "QB/T 2882-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  }
};

export const commentGBT151072013 = (
  idForm: string,
  idCode: string,

) => {
  if (idForm === "GB/T 15107-2013" && idCode === "GB/T 3903.3-2011") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "TEST AREA HIGHER THAN SOCKLINER",
        value: "TEST AREA HIGHER THAN SOCKLINER",
      },
      {
        name: "SOCKLINER HIGHER THAN TEST AREA",
        value: "SOCKLINER HIGHER THAN TEST AREA",
      },
      {
        name: "POOR FORCE",
        value: "POOR FORCE",
      },
      {
        name: "DRIED CEMENT",
        value: "DRIED CEMENT",
      },
      {
        name: "DAMAGE MATERIAL",
        value: "DAMAGE MATERIAL",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "GB/T 15107-2013" && idCode === "GB/T 3903.1-2017") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "THE FLEXING ANGEL IS AT A FORCE OF 30N",
        value: "THE FLEXING ANGEL IS AT A FORCE OF 30N",
      },
      {
        name: "The thickness of flexing area of the soles (28mm) more than 25mm",
        value: "The thickness of flexing area of the soles (28mm) more than 25mm",
      },
      {
        name: "DAMAGE",
        value: "DAMAGE",
      },
      {
        name: "DELAMINATION",
        value: "DELAMINATION",
      },
      {
        name: "BONDING GAP",
        value: "BONDING GAP",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "GB/T 15107-2013" && idCode === "QB/T 2886-2007") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Midsole is insert inside and it is not exposed to outside",
        value: "Midsole is insert inside and it is not exposed to outside",
      },
      {
        name: "No midsole",
        value: "No midsole",
      },
      {
        name: "POOR FORCE",
        value: "POOR FORCE",
      },
      {
        name: "DRIED CEMENT",
        value: "DRIED CEMENT",
      },
      {
        name: "DAMAGE MATERIAL",
        value: "DAMAGE MATERIAL",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "GB/T 15107-2013" && idCode === "QB/T 2882-2007") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "White Color",
        value: "White Color",
      },
      {
        name: "Color migration",
        value: "Color migration",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  }
};

export const checkcommentGBT151072013 = (comment: string) => {
  switch (comment) {
    case 'THE FLEXING ANGEL IS AT A FORCE OF 30N':
    case 'Other':
    case 'Refer Report No.':
      return true;
    default:
      return false;
  }
}

//ADSZ0142022
export const standardStatusResultADSZ0142022 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (idForm === "ADSZ 014-2022" && idCode === "GB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 25 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 014-2022" && idCode === "QB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 20 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 014-2022" && idCode === "HG/T 2871-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 014-2022" &&
    (idtest === "ADSZ014-QBT2884-Solid-1" ||
      idtest === "ADSZ014-QBT2884-Solid-2" ||
      idtest === "ADSZ014-QBT2884-Solid-3" ||
      idtest === "ADSZ014-QBT2884-Solid-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 250 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 014-2022" &&
    (idtest === "ADSZ014-QBT2884-Foam-5" ||
      idtest === "ADSZ014-QBT2884-Foam-6" ||
      idtest === "ADSZ014-QBT2884-Foam-7" ||
      idtest === "ADSZ014-QBT2884-Foam-8")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 450 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 014-2022" && idCode === "GB/T 3920") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 20 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  }
};

export const extra10RequirementResultADSZ0142022 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (idForm === "ADSZ 014-2022" && idCode === "GB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 27.5 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 014-2022" && idCode === "QB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 22 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 014-2022" && idCode === "HG/T 2871-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 014-2022" &&
    (idtest === "ADSZ014-QBT2884-Solid-1" ||
      idtest === "ADSZ014-QBT2884-Solid-2" ||
      idtest === "ADSZ014-QBT2884-Solid-3" ||
      idtest === "ADSZ014-QBT2884-Solid-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 225 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 014-2022" &&
    (idtest === "ADSZ014-QBT2884-Foam-5" ||
      idtest === "ADSZ014-QBT2884-Foam-6" ||
      idtest === "ADSZ014-QBT2884-Foam-7" ||
      idtest === "ADSZ014-QBT2884-Foam-8")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 405 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 014-2022" && idCode === "GB/T 3920") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 22 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  }
};

export const extra20RequirementResultADSZ0142022 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (idForm === "ADSZ 014-2022" && idCode === "GB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 30 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 014-2022" && idCode === "QB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 24 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 014-2022" && idCode === "HG/T 2871-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 014-2022" &&
    (idtest === "ADSZ014-QBT2884-Solid-1" ||
      idtest === "ADSZ014-QBT2884-Solid-2" ||
      idtest === "ADSZ014-QBT2884-Solid-3" ||
      idtest === "ADSZ014-QBT2884-Solid-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 200 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 014-2022" &&
    (idtest === "ADSZ014-QBT2884-Foam-5" ||
      idtest === "ADSZ014-QBT2884-Foam-6" ||
      idtest === "ADSZ014-QBT2884-Foam-7" ||
      idtest === "ADSZ014-QBT2884-Foam-8")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 360 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 014-2022" && idCode === "GB/T 3920") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 24 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  }
};

export const commentADSZ0142022 = (
  idForm: string,
  idCode: string,
  number_report: number
) => {
  if (idForm === "ADSZ 014-2022" && idCode === "GB/T 21396-2008") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Due to shoe construction",
        value: "Due to shoe construction",
      },
      {
        name: "POOR FORCE",
        value: "POOR FORCE",
      },
      {
        name: "DRIED CEMENT",
        value: "DRIED CEMENT",
      },
      {
        name: "DAMAGE MATERIAL",
        value: "DAMAGE MATERIAL",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "ADSZ 014-2022" && idCode === "QB/T 21396-2008") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Midsole is insert inside and it is not exposed to outside",
        value: "Midsole is insert inside and it is not exposed to outside",
      },
      {
        name: "No midsole",
        value: "No midsole",
      },
      {
        name: "POOR FORCE",
        value: "POOR FORCE",
      },
      {
        name: "DRIED CEMENT",
        value: "DRIED CEMENT",
      },
      {
        name: "DAMAGE MATERIAL",
        value: "DAMAGE MATERIAL",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "ADSZ 014-2022" && idCode === "HG/T 2871-2008") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "THE FLEXING ANGEL IS AT A FORCE OF 30N",
        value: "THE FLEXING ANGEL IS AT A FORCE OF 30N",
      },
      {
        name: "The thickness of flexing area of the soles (28mm) more than 25mm",
        value: "The thickness of flexing area of the soles (28mm) more than 25mm",
      },
      {
        name: "DAMAGE",
        value: "DAMAGE",
      },
      {
        name: "DELAMINATION",
        value: "DELAMINATION",
      },
      {
        name: "BONDING GAP",
        value: "BONDING GAP",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "ADSZ 014-2022" && idCode === "QB/T 2884" && (number_report === 1 || number_report === 2 || number_report === 3 || number_report === 4)) {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE",
        value: "THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "ADSZ 014-2022" && idCode === "GB/T 3920" && number_report === 1) {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "WHITE COLOR",
        value: "WHITE COLOR",
      },
      {
        name: "Color migration",
        value: "Color migration"
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else {
    return [
      {
        name: "",
        value: ""
      },
      {
        name: "Other",
        value: "Other"
      }
    ]
  }
};

export const checkcommentADSZ0142022 = (comment: string) => {
  switch (comment) {
    case 'THE FLEXING ANGEL IS AT A FORCE OF 30N':
    case 'THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE':
    case 'Other':
    case 'Refer Report No.':
      return true;
    default:
      return false;
  }
}

//QBT43312021
export const standardStatusResultQBT43312021 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (
    idForm === "QB/T 4331-2021" &&
    (idtest === "QBT4331-GBT3903.3-1" || idtest === "QBT4331-GBT3903.3-2")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 40 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "QB/T 4331-2021" &&
    (idtest === "QBT4331-GBT3903.3-3" || idtest === "QBT4331-GBT3903.3-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 60 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.1-2017") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.2-2017") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 14 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "QB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 18 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.4-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 40 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "QB/T 2882-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  }
};

export const extra10RequirementResultQBT43312021 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (
    idForm === "QB/T 4331-2021" &&
    (idtest === "QBT4331-GBT3903.3-1" || idtest === "QBT4331-GBT3903.3-2")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 44 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "QB/T 4331-2021" &&
    (idtest === "QBT4331-GBT3903.3-3" || idtest === "QBT4331-GBT3903.3-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 66 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.1-2017") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.2-2017") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 12.6 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "QB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 19.8 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.4-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 44 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "QB/T 2882-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  }
};

export const extra20RequirementResultQBT43312021 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (
    idForm === "QB/T 4331-2021" &&
    (idtest === "QBT4331-GBT3903.3-1" || idtest === "QBT4331-GBT3903.3-2")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 48 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "QB/T 4331-2021" &&
    (idtest === "QBT4331-GBT3903.3-3" || idtest === "QBT4331-GBT3903.3-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 72 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.1-2017") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.2-2017") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 11.2 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "QB/T 21396-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 21.6 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.4-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 48 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "QB/T 4331-2021" && idCode === "QB/T 2882-2007") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  }
};

export const commentQBT43312021 = (
  idForm: string,
  idCode: string,

) => {
  if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.3-2011") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "TEST AREA HIGHER THAN SOCKLINER",
        value: "TEST AREA HIGHER THAN SOCKLINER",
      },
      {
        name: "SOCKLINER HIGHER THAN TEST AREA",
        value: "SOCKLINER HIGHER THAN TEST AREA",
      },
      {
        name: "POOR FORCE",
        value: "POOR FORCE",
      },
      {
        name: "DRIED CEMENT",
        value: "DRIED CEMENT",
      },
      {
        name: "DAMAGE MATERIAL",
        value: "DAMAGE MATERIAL",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.1-2017") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "THE FLEXING ANGEL IS AT A FORCE OF 30N",
        value: "THE FLEXING ANGEL IS AT A FORCE OF 30N",
      },
      {
        name: "The thickness of flexing area of the soles (28mm) more than 25mm",
        value: "The thickness of flexing area of the soles (28mm) more than 25mm",
      },
      {
        name: "SHOE SIZE IS SMALLER THAN 230mm",
        value: "SHOE SIZE IS SMALLER THAN 230mm",
      },
      {
        name: "DAMAGE",
        value: "DAMAGE",
      },
      {
        name: "DELAMINATION",
        value: "DELAMINATION",
      },
      {
        name: "BONDING GAP",
        value: "BONDING GAP",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "QB/T 4331-2021" && idCode === "QB/T 21396-2008") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Midsole is insert inside and it is not exposed to outside",
        value: "Midsole is insert inside and it is not exposed to outside",
      },
      {
        name: "No midsole",
        value: "No midsole",
      },
      {
        name: "POOR FORCE",
        value: "POOR FORCE",
      },
      {
        name: "DRIED CEMENT",
        value: "DRIED CEMENT",
      },
      {
        name: "DAMAGE MATERIAL",
        value: "DAMAGE MATERIAL",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "QB/T 4331-2021" && idCode === "GB/T 3903.4-2008") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "NOT ENOUGH FLAT AREA FOR REFERENCE ",
        value: "NOT ENOUGH FLAT AREA FOR REFERENCE ",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "QB/T 4331-2021" && idCode === "QB/T 2882-2007") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "White color",
        value: "White color",
      },
      {
        name: "Color migration",
        value: "Color migration",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else {
    return [
      {
        name: "",
        value: ""
      },
      {
        name: "Other",
        value: "Other"
      }
    ]
  }
};

export const checkcommentQBT43312021 = (comment: string) => {
  switch (comment) {
    case 'THE FLEXING ANGEL IS AT A FORCE OF 30N':
    case 'Other':
    case 'Refer Report No.':
      return true;
    default:
      return false;
  }
}

//ADSZ0812023
export const standardStatusResultADSZ0812023 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (idForm === "ADSZ 081-2023" && idCode === "BS/T Speed") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 20 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 081-2023" && idCode === "HG/T 2871-2022") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 081-2023" &&
    (idtest === "ADSZ081-QBT2884-Solid-1" ||
      idtest === "ADSZ081-QBT2884-Solid-2" ||
      idtest === "ADSZ081-QBT2884-Solid-3" ||
      idtest === "ADSZ081-QBT2884-Solid-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 200 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 081-2023" &&
    (idtest === "ADSZ081-QBT2884-Foam-5" ||
      idtest === "ADSZ081-QBT2884-Foam-6" ||
      idtest === "ADSZ081-QBT2884-Foam-7" ||
      idtest === "ADSZ081-QBT2884-Foam-8")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 450 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 081-2023" && idCode === "GB/T 531.1-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 081-2023" && idCode === "GB/T 3920") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  }
};

export const extra10RequirementResultADSZ0812023 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (idForm === "ADSZ 081-2023" && idCode === "BS/T Speed") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 22 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 081-2023" && idCode === "HG/T 2871-2022") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 081-2023" &&
    (idtest === "ADSZ081-QBT2884-Solid-1" ||
      idtest === "ADSZ081-QBT2884-Solid-2" ||
      idtest === "ADSZ081-QBT2884-Solid-3" ||
      idtest === "ADSZ081-QBT2884-Solid-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 180 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 081-2023" &&
    (idtest === "ADSZ081-QBT2884-Foam-5" ||
      idtest === "ADSZ081-QBT2884-Foam-6" ||
      idtest === "ADSZ081-QBT2884-Foam-7" ||
      idtest === "ADSZ081-QBT2884-Foam-8")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 405 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 081-2023" && idCode === "GB/T 531.1-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 081-2023" && idCode === "GB/T 3920") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  }
};

export const extra20RequirementResultADSZ0812023 = (
  idForm: string,
  idCode: string,
  idtest: string,
  result: string
) => {
  if (idForm === "ADSZ 081-2023" && idCode === "BS/T Speed") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) >= 24 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 081-2023" && idCode === "HG/T 2871-2022") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 081-2023" &&
    (idtest === "ADSZ081-QBT2884-Solid-1" ||
      idtest === "ADSZ081-QBT2884-Solid-2" ||
      idtest === "ADSZ081-QBT2884-Solid-3" ||
      idtest === "ADSZ081-QBT2884-Solid-4")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 160 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (
    idForm === "ADSZ 081-2023" &&
    (idtest === "ADSZ081-QBT2884-Foam-5" ||
      idtest === "ADSZ081-QBT2884-Foam-6" ||
      idtest === "ADSZ081-QBT2884-Foam-7" ||
      idtest === "ADSZ081-QBT2884-Foam-8")
  ) {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return Number(result) <= 360 ? "Pass" : "Fail";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 081-2023" && idCode === "GB/T 531.1-2008") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  } else if (idForm === "ADSZ 081-2023" && idCode === "GB/T 3920") {
    if (result !== "" && result.toUpperCase() !== "N/A" && result.toUpperCase() !== "INVALID") {
      return " ";
    } else {
      return " ";
    }
  }
};

export const commentADSZ0812023 = (
  idForm: string,
  idCode: string,
  number_report: number
) => {
  if (idForm === "ADSZ 081-2023" && idCode === "BS/T Speed") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "Due to shoe construction",
        value: "Due to shoe construction",
      },
      {
        name: "POOR FORCE",
        value: "POOR FORCE",
      },
      {
        name: "DRIED CEMENT",
        value: "DRIED CEMENT",
      },
      {
        name: "DAMAGE MATERIAL",
        value: "DAMAGE MATERIAL",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "ADSZ 081-2023" && idCode === "HG/T 2871-2022") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "THE FLEXING ANGEL IS AT A FORCE OF 30N",
        value: "THE FLEXING ANGEL IS AT A FORCE OF 30N",
      },
      {
        name: "The thickness of flexing area of the soles (28mm) more than 25mm",
        value: "The thickness of flexing area of the soles (28mm) more than 25mm",
      },
      {
        name: "DAMAGE",
        value: "DAMAGE",
      },
      {
        name: "DELAMINATION",
        value: "DELAMINATION",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "ADSZ 081-2023" && idCode === "QB/T 2884" && (number_report === 1 || number_report === 2 || number_report === 3 || number_report === 4)) {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE",
        value: "THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "ADSZ 081-2023" && idCode === "GB/T 531.1-2008") {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "NOT ENOUGH FLAT AREA FOR REFERENCE",
        value: "NOT ENOUGH FLAT AREA FOR REFERENCE",
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else if (idForm === "ADSZ 081-2023" && idCode === "GB/T 3920" && number_report === 1) {
    return [
      {
        name: "",
        value: "",
      },
      {
        name: "WHITE COLOR",
        value: "WHITE COLOR",
      },
      {
        name: "Color migration",
        value: "Color migration"
      },
      {
        name: "Other",
        value: "Other",
      },
    ];
  } else {
    return [
      {
        name: "",
        value: ""
      },
      {
        name: "Other",
        value: "Other"
      }
    ]
  }
};

export const checkcommentADSZ0812023 = (comment: string) => {
  switch (comment) {
    case 'THE FLEXING ANGEL IS AT A FORCE OF 30N':
    case 'THICKNESS AFTER BUFFING NOTEST PLATE RESULT FOR REFERENCE':
    case 'Other':
    case 'Refer Report No.':
      return true;
    default:
      return false;
  }
}