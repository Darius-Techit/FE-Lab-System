export interface ISampleScheduleSeach {
  Lab_No: string;
  Model_ID: string;
  Season: string;
  BR_Date: string;
  Article: string;
  Category: string;
  Product_Type: string;
  Intended_Use: string;
  Hide_Drop: boolean;
  Hide_Transfer: boolean;
  Hide_Dropped: boolean;
}

export const sampleScheduleSearch: ISampleScheduleSeach = {
  Lab_No: "",
  Model_ID: "",
  Season: "",
  BR_Date: "",
  Article: "",
  Category: "",
  Product_Type: "",
  Intended_Use: "",
  Hide_Drop: false,
  Hide_Transfer: false,
  Hide_Dropped: false,
};

export interface ISampleInf {
  Season: string | any;
  Category: string | any;
  Model_ID: string | any;
  Material_Way_ID: string | any;
  Article: string | any;
  Model_Name: string | any;
  Main_Sub: string | any;
  CR2_Deadline: string | any;
  BR_Date: string | any;
  Size: string;
  FD_Name: string;
  LookSee: boolean | any;
  Dropped: boolean | any;
  Transfer: boolean | any;
  Product_Level: string | any;
  Division: string | any;
  Construction_Type: string | any;
  Delivery_Status: string | any;
  Failed_Item: string | any;
  Dev_Code: string;
  Dev_Type: string;
}

export const TABLE_HEAD = [
  {
    name: "Season",
    state: "Season",
    // width: "7%",
  },
  {
    name: "Category",
    state: "Category",
    // width: "7%",
  },
  {
    name: "Material Way ID",
    state: "Material_Way_ID",
    width: "5%",
  },
  {
    name: "Model ID",
    state: "Model_ID",
    // width: "7%",
  },
  {
    name: "Article",
    state: "Article",
    // width: "7%",
  },
  {
    name: "Model Name",
    state: "Model_Name",
    // width: "7%",
  },
  {
    name: "Main/Sub Art",
    state: "Main_Sub",
    // width: "7%",
  },
  {
    name: "Product Level",
    state: "Product_Level",
    // width: "7%",
  },
  {
    name: "Division",
    state: "Division",
    // width: "7%",
  },
  {
    name: "Dev",
    state: "Dev_Code",
    // width: "7%",
  },
  {
    name: "CR1 Deadline",
    state: "CR1_Deadline",
    // width: "7%",
  },
  {
    name: "CR2 Deadline",
    state: "CR2_Deadline",
    // width: "7%",
  },
  {
    name: "BR date",
    state: "BR_Date",
    // width: "7%",
  },
  {
    name: "FD Name",
    state: "FD_Name",
    // width: "7%",
  },
];

export const DeliveryStatusColor = (item: string) => {
  if (item) {
    const data = item.split("*");
    switch (data[0].trim()) {
      case "Return":
        return "bg-[#a6a6a6] text-white font-bold";
      case "Waiting for delivery":
        return "bg-[#f47362] text-white font-bold";
      case "Testing":
        return "bg-[#fac150] text-white font-bold";
      case "Waiting for confirm":
        return "bg-[#b0cd9c] text-white font-bold";
      case "Completed":
        return "bg-[#5e913b] text-white font-bold";
      case "Receiving":
        return "bg-[#9dc3e6] text-white font-bold";
      default:
        return "";
    }
  }
};
