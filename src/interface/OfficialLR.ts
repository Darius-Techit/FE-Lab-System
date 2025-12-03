export interface ILimitedReleaseOfficialLR {
  Ticket_ID?: string;
  ID_Register_Test: string;
  Attachment: string;
  Attachment_Name: string;
  Release_Type: string;
  Rejected_Test_Type: string;
  Lab_No: string;
  Model_ID: string;
  Season: string;
  Model_Name: string;
  Article: string;
  Main_Sub: string;
  Milestone: string;
  Intended_Use: string;
  Category: string;
  BOM_BR_Date: string;
  Supplier_Material_ID: string;
  T2_Supplier_Name: string;
  Material_Name: string;
  ERP_Material_ID: string;
  Part_Group: string;
  Rejected_Test: string;
  Comment: string;
  Reason: string;
  Status?: string;
  Wear_Test_Report: string;
  Date_Requested: string;
  Document_Check: string;
  Document_Check_Remark: string;
  Release_Reject: string;
  Release_Reject_Remark: string;
  Lab_Sup_Confirm: string;
  Responsible_For_Releasing: string;
  Request_ID: string;
  Email: string;
  Date_Modified: string;
  Approval: string;
  Method_Name: string;
  Attachment_DTR: string;
  Attachment_FTR: string;
  Attachment_FGT: string;
  Attachment_FIT_Test_Report: string;
  Attachment_Wear_Test_Report: string;
  Attachment_Email_LO: string;
  Attachment_Email_T2: string;

  Attachment_Name_DTR: string;
  Attachment_Name_FTR: string;
  Attachment_Name_FGT: string;
  Attachment_Name_FIT_Test_Report: string;
  Attachment_Name_Wear_Test_Report: string;
  Attachment_Name_Email_LO: string;
  Attachment_Name_Email_T2: string;
}

export interface IAttachmentFileOfficialLR {
  ID: string;
  Type_Name: string;
  Attachment_Name: string;
  Attachment: string;
  Created_User: string;
  User_Name: string;
  Dated_User: string;
}

export const TABLE_HEAD = [
  {
    name: "",
    state: "",
  },
  {
    name: "Ticket ID",
    state: "Ticket_ID",
  },
  {
    name: "Attachment",
    state: "Attachment",
  },
  {
    name: "Release Type",
    state: "Release_Type",
  },
  {
    name: "Rejected Test Type",
    state: "Rejected_Test_Type",
  },
  {
    name: "Lab No",
    state: "Lab_No",
    width: "5%",
  },
  {
    name: "Model Number",
    state: "Model_ID",
  },
  {
    name: "Model Name",
    state: "Model_Name",
  },
  {
    name: "Article Number",
    state: "Article",
  },
  {
    name: "Intended Use",
    state: "Intended_Use",
  },
  {
    name: "Bom/BR Date",
    state: "BOM_BR_Date",
  },
  {
    name: "Supplier Material ID",
    state: "Supplier_Material_ID",
  },
  {
    name: "Part Group",
    state: "Part_Group",
  },
  {
    name: "Rejected Test",
    state: "Rejected_Test",
  },
  {
    name: "Comment",
    state: "Comment"
  },
  {
    name: "Reason",
    state: "Reason",
  },
  {
    name: "Status",
    state: "Status",
  },
  {
    name: "Date Requested",
    state: "Date_Requested",
  },
  {
    name: "Document Check",
    state: "Document_Check",
  },
  {
    name: "Lab Sup. Validation",
    state: "Release_Reject",
  },
  {
    name: "Lab Manager",
    state: "Lab_Sup_Confirm",
  },
  {
    name: "Responsible for Releasing",
    state: "Responsible_For_Releasing",
  },
  {
    name: "Approval",
    state: "Approval",
  },
  {
    name: "Request ID",
    state: "Request_ID",
  },
  {
    name: "Requester Email",
    state: "Email",
  },
  {
    name: "Date Modified",
    state: "Date_Modified",
  },
  {
    name: "",
    state: "History",
  },
];

export const reasonOfficialInternalLR = (method: string) => {
  switch (method) {
    case "FGT-01":
      return [
        {
          label: "",
          value: "",
        },
        {
          label:
            "Due to the material characteristic,the material showed the slight color change with a half level gap and the color tone can not be adjusted or be improved anymore after consulting with HQ designer and material supplier.The case already aligned with LO VN Team for the limited release",
          value:
            "Due to the material characteristic,the material showed the slight color change with a half level gap and the color tone can not be adjusted or be improved anymore after consulting with HQ designer and material supplier.The case already aligned with LO VN Team for the limited release",
        },
        {
          label:
            "The commitment E-mail from material supplier is attached in the ticket",
          value:
            "The commitment E-mail from material supplier is attached in the ticket",
        },
        {
          label: "Other",
          value: "Other",
        },
      ];
    case "FGT-04":
      return [
        {
          label: "",
          value: "",
        },
        {
          label:
            "Due to the material characteristic with the sensative color pigment,the material can not reach the sun test requirement with a half level gap and can not improve from material supplier anymore. The case already aligned with T1 Testing Team for the limited release",
          value:
            "Due to the material characteristic with the sensative color pigment,the material can not reach the sun test requirement with a half level gap and can not improve from material supplier anymore. The case already aligned with T1 Testing Team for the limited release",
        },
        {
          label:
            "Due to the material characteristic with the sensative color pigment, the material can not reach the sun test requirement with more than a half level gap and the color tone can not be adjusted or be improved anymore after consulting with HQ designer and material supplier. The case already aligned with LO VN Team for the limited release",
          value:
            "Due to the material characteristic with the sensative color pigment, the material can not reach the sun test requirement with more than a half level gap and the color tone can not be adjusted or be improved anymore after consulting with HQ designer and material supplier. The case already aligned with LO VN Team for the limited release",
        },
        {
          label: "Other",
          value: "Other",
        },
      ];
    case "FGT-13+14":
    case "FGT-14":
      return [
        {
          label: "",
          value: "",
        },
        {
          label:
            "Due to the material characteristic, the shoes are not suitable for washing. The washed test specimen failed slightly. The case already aligned with HQ PjM and T1 Testing Team for the limited release. The anti washing hangtag already added in Origo BOM accordingly",
          value:
            "Due to the material characteristic, the shoes are not suitable for washing. The washed test specimen failed slightly. The case already aligned with HQ PjM and T1 Testing Team for the limited release. The anti washing hangtag already added in Origo BOM accordingly",
        },
        {
          label:
            "Due to the material characteristic, the shoes are not suitable for washing. The washed test specimen failed severely. The case already aligned with HQ PjM and LO VN Team for the limited release. The anti washing hangtag already added in Origo BOM accordingly",
          value:
            "Due to the material characteristic, the shoes are not suitable for washing. The washed test specimen failed severely. The case already aligned with HQ PjM and LO VN Team for the limited release. The anti washing hangtag already added in Origo BOM accordingly",
        },
        {
          label: "Other",
          value: "Other",
        },
      ];
    case "FGT-30A":
    case "FGT-30B":
      return [
        {
          label: "",
          value: "",
        },
        {
          label:
            "Due to the tooling design, the shoe can not reach the full cycle time requirement in the guideline. Considering the passed wear test result, the related departments acknowledge the limitation of the tooling design and agree for the limited release",
          value:
            "Due to the tooling design, the shoe can not reach the full cycle time requirement in the guideline. Considering the passed wear test result,the related departments acknowledge the limitation of the tooling design and agree for the limited release",
        },
        {
          label:
            "The case already aligned with HQ Director, VN OA Manager, LOD, LOQ and T1 Quality Team",
          value:
            "The case already aligned with HQ Director, VN OA Manager, LOD, LOQ and T1 Quality Team",
        },
        {
          label: "Other",
          value: "Other",
        },
      ];
    default:
      return [
        {
          label: "",
          value: "",
        },
        {
          label: "Other",
          value: "Other",
        },
      ];
  }
};
