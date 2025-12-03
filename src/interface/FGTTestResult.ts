import RegisterTestApi from "../api/RegisterTest/RegisterTest";

export type fieldProps = {
  field: string;
  type?: string;
};

export interface IRegisterTestFGT {
  ID_Register_Test: string;
  Article: string;
  Category: string;
  Lab_Test_Number: string;
  Product_Level: string;
  Product_Name: string;
  Season: string;
  Stage: string;
  Lab_No: string;
  Comment: string;
  Confirm_Lab_Manager: string;
  Confirm_Lab_Leader: string;
  Confirm_Team_Leader: string;
  Lab_Receive_Date: string;
  Report_Finished_Date: string;
  Date_Lab_Sign1: string;
  Date_Lab_Sign2: string;
  Created_User: string;
}

interface TestItem {
  name: string;
}

interface Select {
  name: string;
  value: string;
}

export interface IFGTTestResult {
  Code: string;
  ID_Test_Method: string;
  Test_Method_Name: string;
  Testing: string;
  showTesting: TestItem[];
  Requirement?: Select[];
  FieldTesting: fieldProps;
  Field: fieldProps;
  Result: string | number | any;
  Test_Status: string;
  Confirm_FD_Decision: string;
  File: string;
  Evaluation: string;
  Comment: string;
  initResult?: string;
}

export interface IFGTTestResultTesting {
  ID_Test_Method: string;
  Testing: string;
  FieldTesting: fieldProps;
}

export const fieldTesting = (idTestMethod: string) => {
  switch (idTestMethod) {
    case "PHP-FW0702-SFT":
    case "PHP-FW0722-RACP":
    case "PHP-FW0730-WTSLA":
    case "PHP-FW0730-WTSLI":
    case "PHP-FW0764-RTSO":
      return {
        field: "select",
      };

    default:
      return {
        field: "input",
        type: "text",
      };
  }
};

export const getTestResultTestingFGT = async (data: any) => {
  const response = await RegisterTestApi.getTestResultTestingFGT(data);
  if (response.data.status === 200) {
    // console.log(response.data.data)
    return response.data.data.map((item: any) => ({
      name: item.Testing,
      value: item.Testing,
    }));
  }
  return [];
};

export const fieldResult = (idTestMethod: string) => {
  switch (idTestMethod) {
    case "PHP-FW0701-AHCC":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0701-AHCCCLRUB":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0701-AHCCFL":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0701-AHCCNEON":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0701-AHCCPUR":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0701-AHCCTPU":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0701-AHCM":
      return {
        field: "select",
      };
    case "PHP-FW0701-AHSHR":
      return {
        field: "select",
      };
    case "PHP-FW0701-AHVIC":
      return {
        field: "select",
      };
    case "PHP-FW0702-SFT":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0704-AGWSLFLCOL":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0704-AGWSLT":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0704-AGWSLTPU":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0708-CPPALL":
      return {
        field: "select",
      };
    case "PHP-FW0709-UP":
      return {
        field: "select",
      };
    case "PHP-FW0713-BTALL":
      return {
        field: "select",
      };
    case "PHP-FW0714":
      return {
        field: "select",
      };
    case "PHP-FW0714-BWALL":
      return {
        field: "select",
      };
    case "PHP-FW0722-RACP":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0728-PCAD":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0728-PCADFF":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0730-WTSLA":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0730-WTSLI":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0764-RTSO":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0766-SAFT":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0768-NMT":
      return {
        field: "select",
      };
    case "PHP-FW0775-DWDWF":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0775-SLIDWFCH":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0775-SLIWWFCH":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0775-DWDFF":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0775-DWDRF":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0775-SLIDFF":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0775-SLIDRF":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0775-SLIWFOF":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0775-SLIWRF":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0778-KSSE":
      return {
        field: "select",
      };
    case "PHP-FW0778-KSSMP":
      return {
        field: "select",
      };
    case "PHP-FW0778-KSSP":
      return {
        field: "select",
      };
    case "PHP-FW0778-KSTENT":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0778-KSTOT":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0779-SIT":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0779-SITW":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-FW0799-PW":
      return {
        field: "input",
        type: "text",
      };
    case "PHP-UN0799-PRODW":
      return {
        field: "input",
        type: "text",
      };
  }
};

export const fieldTestResult = (
  value: number | string | any,
  idTestMethod: string,
  productLevel?: string | any,
  constructionType?: string | any,
  size?: string | any,
  category?: string | any,
  division?: string | any
) => {

  switch (idTestMethod) {
    case "PHP-FW0701-AHCC":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 4 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0701-AHCCCLRUB":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 3 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0701-AHCCFL":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 3.5 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0701-AHCCNEON":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 3 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0701-AHCCPUR":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 3 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0701-AHCCTPU":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 3 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0701-AHCM":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0701-AHSHR":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0701-AHVIC":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0702-SFT":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        let target = 0;
        if (productLevel === "FASHION" || constructionType.toUpperCase() === "VULCANIZED" || constructionType.toUpperCase() === "VULCANIZE") {
          if (["3UK", "5.5K", "11.5K"].includes(size)) {
            target = 55000;
          } else {
            target = 60000;
          }
        } else if (["PERFORMANCE", "HYBRID", "CASUAL"].includes(productLevel)) {
          target = 45000;
        }
        return Number(value) >= target ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0704-AGWSLFLCOL":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 3 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0704-AGWSLT":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0704-AGWSLTPU":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 4 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0708-CPPALL":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0709-UP":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0713-BTALL":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0714":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0714-BWALL":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0722-RACP":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        let target = 0;
        if (["FASHION", "CASUAL"].includes(productLevel)) {
          target = 300;
        } else if (["PERFORMANCE", "HYBRID"].includes(productLevel)) {
          target = 500;
        }
        return Number(value) >= target ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0728-PCAD":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 2 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0728-PCADFF":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 2.7 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0730-WTSLA":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        let target = 0;
        if (category?.toUpperCase() === 'SPSP') {
          if (productLevel?.toUpperCase() === 'PERFORMANCE') {
            target = division?.toUpperCase() === 'INDOOR' ? 10000 : 5000;
          } else if (productLevel?.toUpperCase() === 'HYBRID') {
            if (division?.toUpperCase() === 'INDOOR') {
              target = 5000;
            } else {
              target = 2500;
            }
          }
        }

        if (category?.toUpperCase() === 'BASKETBALL') {
          if (productLevel?.toUpperCase() === 'PERFORMANCE') {
            target = 7500;
          } else if (productLevel?.toUpperCase() === 'HYBRID') {
            target = division?.toUpperCase() === 'BASKETBALL' ? 3750 : 7500;
          }
        }
        return Number(value) >= target ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0730-WTSLI":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        let target = 0;
        if (
          (category?.toUpperCase() === 'SPSP' && productLevel?.toUpperCase() === 'PERFORMANCE') ||
          (category?.toUpperCase() === 'SPSP' && productLevel?.toUpperCase() === 'HYBRID' && division?.toUpperCase() === 'TENNIS') ||
          (category?.toUpperCase() === 'BASKETBALL' && productLevel?.toUpperCase() === 'HYBRID' && (division?.toUpperCase() === 'TENNIS' || division?.toUpperCase() === 'INDOOR')) ||
          (productLevel?.toUpperCase() === 'CASUAL') ||
          (['CASUAL', 'HYBRID', 'PERFORMANCE'].includes(productLevel?.toUpperCase()) && division?.toUpperCase() === 'VULCANIZED')
        ) {
          target = 12000;
        } else if (
          ['CASUAL', 'HYBRID', 'PERFORMANCE'].includes(productLevel?.toUpperCase()) && division?.toUpperCase() === 'RUNNING'
        ) {
          target = 22000;
        } else if (
          productLevel?.toUpperCase() === 'FASHION'
        ) {
          target = 6000;
        } else if (
          category?.toUpperCase() === 'BASKETBALL' && ['PERFORMANCE', 'HYBRID'].includes(productLevel?.toUpperCase())
        ) {
          target = 18000;
        }
        return Number(value) >= target ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0764-RTSO":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        let target = 0;
        if (["FASHION", "CASUAL"].includes(productLevel)) {
          target = 3;
        } else if (["PERFORMANCE", "HYBRID"].includes(productLevel)) {
          target = 4;
        }
        return Number(value) >= target ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0766-SAFT":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 50000 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0768-NMT":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0775-DWDWF":
    case "PHP-FW0775-SLIDWFCH":
    case "PHP-FW0775-DWDFF":
    case "PHP-FW0775-DWDRF":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value <= 35 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0775-SLIWWFCH":
    case "PHP-FW0775-SLIDFF":
    case "PHP-FW0775-SLIDRF":
    case "PHP-FW0775-SLIWFOF":
    case "PHP-FW0775-SLIWRF":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value >= "0.5" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0778-KSSE":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0778-KSSMP":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0778-KSSP":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return value === "Pass" ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0778-KSTENT":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 100 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0778-KSTOT":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 6.9 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0779-SIT":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) <= 150 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0779-SITW":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) <= 100 ? "Pass" : "Fail";
      } else {
        return " ";
      }
    case "PHP-FW0799-PW":
    case "PHP-UN0799-PRODW":
      if (value !== "" && value.toUpperCase() !== "N/A" && value.toUpperCase() !== "INVALID") {
        return Number(value) >= 0 && Number(value) <= 10000 ? "Pass" : "Fail";
      } else {
        return " ";
      }
  }
};

//FGT-08, 13, 13+14, 30AB, 75, 28, 78, 99
export const extraFile = (idTestMethod: string) => {
  switch (idTestMethod) {
    case "FGT-01":
    case "FGT-02":
    case "FGT-04":
    case "FGT-08":
    case "FGT-13":
    case "FGT-13+14":
    case "FGT-14":
    case "FGT-22":
    case "FGT-28":
    case "FGT-30":
    case "FGT-30A":
    case "FGT-30B":
    case "FGT-64":
    case "FGT-66":
    case "FGT-68":
    case "FGT-75":
    case "FGT-78":
    case "FGT-79":
    case "FGT-99":
      return true;
  }
};

export const evaluation = (idTestMethod: string) => {
  switch (idTestMethod) {
    case "PHP-FW0701-AHCC":
    case "PHP-FW0701-AHCCNEON":
    case "PHP-FW0701-AHCCFL":
    case "PHP-FW0701-AHCCPUR":
    case "PHP-FW0701-AHCCTPU":
    case "PHP-FW0701-AHCCCLRUB":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "N/A",
          value: "N/A",
        },
        {
          name: "Change color at",
          value: "Change color at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0701-AHCM":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Color migration from",
          value: "Color migration from",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0701-AHSHR":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Shrinkage",
          value: "Shrinkage",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0701-AHVIC":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Damage of the surface",
          value: "Damage of the surface",
        },
        {
          name: "Damage of the seams",
          value: "Damage of the seams",
        },
        {
          name: "Lamintaion at",
          value: "Lamintaion at",
        },
        {
          name: "Air bubbles at",
          value: "Air bubbles at",
        },
        {
          name: "Bonding gap at",
          value: "Bonding gap at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0702-SFT":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Bonding Gap at",
          value: "Bonding Gap at",
        },
        {
          name: "Bonding gap between",
          value: "Bonding gap between",
        },
        {
          name: "Delamination at",
          value: "Delamination at",
        },
        {
          name: "Delamination TPU at",
          value: "Delamination TPU at",
        },
        {
          name: "Delamination between",
          value: "Delamination between",
        },
        {
          name: "Damage material at",
          value: "Damage material at",
        },
        {
          name: "Drop beads at",
          value: "Drop beads at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0704-AGWSLFLCOL":
    case "PHP-FW0704-AGWSLTPU":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Change color at",
          value: "Change color at",
        },
        {
          name: "Shrinkage at",
          value: "Shrinkage at",
        },
        {
          name: "N/A",
          value: "N/A",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0704-AGWSLT":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Change color at",
          value: "Change color at",
        },
        {
          name: "Shrinkage at",
          value: "Shrinkage at",
        },
        {
          name: "Yellow cement",
          value: "Yellow cement",
        },
        {
          name: "N/A",
          value: "N/A",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0708-CPPALL":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Pull out at",
          value: "Pull out at",
        },
        {
          name: "Broken stitching at",
          value: "Broken stitching at",
        },
        {
          name: "Torn material at",
          value: "Torn material at",
        },
        {
          name: "Poor Pressing at",
          value: "Poor Pressing at",
        },
        {
          name: "Eyelet falls out at",
          value: "Eyelet falls out at",
        },
        {
          name: "Poor Force at",
          value: "Poor Force at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0713-BTALL":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Bonding gap between",
          value: "Bonding gap between",
        },
        {
          name: "Delamination between",
          value: "Delamination between",
        },
        {
          name: "Over dried cement at",
          value: "Over dried cement at",
        },
        {
          name: "Torn material at",
          value: "Torn material at",
        },
        {
          name: "Damage material at",
          value: "Damage material at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0714":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Bonding Gap at",
          value: "Bonding Gap at",
        },
        {
          name: "Bonding gap between",
          value: "Bonding gap between",
        },
        {
          name: "Printing Peeled off",
          value: "Printing Peeled off",
        },
        {
          name: "Printing Peeled off at",
          value: "Printing Peeled off at",
        },
        {
          name: "Peeled off Metal decor",
          value: "Peeled off Metal decor",
        },
        {
          name: "Peeled off Metal eyelet",
          value: "Peeled off Metal eyelet",
        },
        {
          name: "Delamination TPU at",
          value: "Delamination TPU at",
        },
        {
          name: "Delamination between",
          value: "Delamination between",
        },
        {
          name: "Damage material at",
          value: "Damage material at",
        },
        {
          name: "Drop beads at",
          value: "Drop beads at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0714-BWALL":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Bonding Gap at",
          value: "Bonding Gap at",
        },
        {
          name: "Bonding gap between",
          value: "Bonding gap between",
        },
        {
          name: "Printing Peeled off",
          value: "Printing Peeled off",
        },
        {
          name: "Printing Peeled off at",
          value: "Printing Peeled off at",
        },
        {
          name: "Delamination TPU at",
          value: "Delamination TPU at",
        },
        {
          name: "Delamination between",
          value: "Delamination between",
        },
        {
          name: "Damage material at",
          value: "Damage material at",
        },
        {
          name: "Dried Cement",
          value: "Dried Cement",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0722-RACP":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Torn material at",
          value: "Torn material at",
        },
        {
          name: "Coating Delaminated at",
          value: "Coating Delaminated at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0728-PCAD":
    case "PHP-FW0728-PCADFF":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Bonding gap between",
          value: "Bonding gap between",
        },
        {
          name: "Delamination between",
          value: "Delamination between",
        },
        {
          name: "Poor pressing at",
          value: "Poor pressing at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0730-WTSLA":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Bonding Gap at",
          value: "Bonding Gap at",
        },
        {
          name: "Bonding gap between",
          value: "Bonding gap between",
        },
        {
          name: "Delamination between",
          value: "Delamination between",
        },
        {
          name: "Delamination at",
          value: "Delamination at",
        },
        {
          name: "Delamination TPU at",
          value: "Delamination TPU at",
        },
        {
          name: "Damage material at",
          value: "Damage material at",
        },
        {
          name: "Drop beads at",
          value: "Drop beads at",
        },
        {
          name: "Abrasion at",
          value: "Abrasion at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0730-WTSLI":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Bonding Gap at",
          value: "Bonding Gap at",
        },
        {
          name: "Bonding gap between",
          value: "Bonding gap between",
        },
        {
          name: "Delamination between",
          value: "Delamination between",
        },
        {
          name: "Delamination at",
          value: "Delamination at",
        },
        {
          name: "Delamination TPU at",
          value: "Delamination TPU at",
        },
        {
          name: "Damage material at",
          value: "Damage material at",
        },
        {
          name: "Drop beads at",
          value: "Drop beads at",
        },
        {
          name: "Abrasion at",
          value: "Abrasion at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0764-RTSO":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Color migration from",
          value: "Color migration from",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0766-SAFT":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Bonding Gap at",
          value: "Bonding Gap at",
        },
        {
          name: "Delamination at",
          value: "Delamination at",
        },
        {
          name: "Damage material at",
          value: "Damage material at",
        },
        {
          name: "Drop beads at",
          value: "Drop beads at",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0768-NMT":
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
    case "PHP-FW0775-DWDWF":
    case "PHP-FW0775-SLIDWFCH":
    case "PHP-FW0775-SLIWWFCH":
    case "PHP-FW0775-DWDFF":
    case "PHP-FW0775-DWDRF":
    case "PHP-FW0775-SLIDFF":
    case "HP-FW0775-SLIDRF":
    case "PHP-FW0775-SLIWFOF":
    case "PHP-FW0775-SLIWRF":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Out of scope for testing",
          value: "Out of scope for testing",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0778-KSSE":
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
    case "PHP-FW0778-KSSMP":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "No Small Parts",
          value: "No Small Parts",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0778-KSSP":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "No Sharp Point",
          value: "No Sharp Point",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0778-KSTENT":
    case "PHP-FW0778-KSTOT":
      return [
        {
          name: "",
          value: "",
        },
        {
          name: "Out of scope for testing",
          value: "Out of scope for testing",
        },
        {
          name: "Other",
          value: "Other",
        },
      ];
    case "PHP-FW0779-SIT":
    case "PHP-FW0779-SITW":
    case "PHP-FW0799-PW":
    case "PHP-UN0799-PRODW":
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

export const checkEvaluation = (evaluation: string) => {
  switch (evaluation) {
    case "Change color at":
    case "Color migration from":
    case "Bonding Gap at":
    case "Delamination TPU at":
    case "Drop beads at":
    case "Abrasion at":
    case "Lamintaion at":
    case "Air bubbles at":
    case "Delamination at":
    case "Over dried cement at":
    case "Torn material at":
    case "Poor pressing at":
    case "Pull out at":
    case "Broken stitching at":
    case "Eyelet falls out at":
    case "Poor Force at":
    case "Shrinkage at":
    case "Coating Delaminated at":
    case "Damage material at":
    case "Poor Pressing at":
    case "Other":
    case "Yellow cement":
    case "Bonding gap between":
    case "Delamination between":
    case "Printing Peeled off at":
      return true;
    default:
      return false;
  }
};

export const requirementPHPFW0701AHCC = [
  {
    label: "Textile: ≥ 4",
    value: "Textile: ≥ 4",
  },
  {
    label: "Vải: ≥ 4",
    value: "Vải: ≥ 4",
  },
  {
    label: "Synthetic: ≥ 4",
    value: "Synthetic: ≥ 4",
  },
  {
    label: "PU: ≥ 4",
    value: "PU: ≥ 4",
  },
  {
    label: "Hard Plastic: ≥ 3",
    value: "Hard Plastic: ≥ 3",
  },
  {
    label: "Polymerfilm: ≥ 4",
    value: "Polymerfilm: ≥ 4",
  },
];
