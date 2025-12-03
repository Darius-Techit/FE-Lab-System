export interface ILimitedReleaseInternalLR {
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
    Reason: string;
    Comment: string;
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

export const TABLE_HEAD = [
    {
        name: "",
        state: ""
    },
    {
        name: "Attachment",
        state: "Attachment"
    },
    {
        name: "Release Type",
        state: "Release_Type"
    },
    {
        name: "Rejected Test Type",
        state: "Rejected_Test_Type"
    },
    {
        name: "Lab No",
        state: "Lab_No"
    },
    {
        name: "Model Number",
        state: "Model_ID"
    },
    {
        name: "Season",
        state: "Season"
    },
    {
        name: "Model Name",
        state: "Model_Name"
    },
    {
        name: "Article Number",
        state: "Article"
    },
    {
        name: "MainArt/SubArt",
        state: "Main_Sub"
    },
    {
        name: "Milestone",
        state: "Milestone"
    },
    {
        name: "Intended Use",
        state: "Intended_Use"
    },
    {
        name: "Category",
        state: "Category"
    },
    {
        name: "Bom/BR Date",
        state: "BOM_BR_Date"
    },
    {
        name: "Supplier Material ID",
        state: "Supplier_Material_ID"
    },
    {
        name: "T2 Supplier Name",
        state: "T2_Supplier_Name"
    },
    {
        name: "Material Name",
        state: "Material_Name"
    },
    {
        name: "ERP Material ID",
        state: "ERP_Material_ID"
    },
    {
        name: "Part Group",
        state: "Part_Group"
    },
    {
        name: "Rejected Test",
        state: "Rejected_Test"
    },
    {
        name: "Comment",
        state: "Comment"
    },
    {
        name: "Reason",
        state: "Reason"
    },
    // {
    //     name: "Wear Test Report",
    //     state: "Wear_Test_Report"
    // },
    {
        name: "Date Requested",
        state: "Date_Requested"
    },
    {
        name: "Document Check",
        state: "Document_Check"
    },
    {
        name: "Lab Sup. Validation",
        state: "Release_Reject"
    },
    {
        name: "Lab Manager",
        state: "Lab_Sup_Confirm"
    },
    {
        name: "Responsible for Releasing",
        state: "Responsible_For_Releasing"
    },
    {
        name: "Approval",
        state: "Approval"
    },
    {
        name: "Request ID",
        state: "Request_ID"
    },
    {
        name: "Requester Email",
        state: "Email"
    },
    {
        name: "Date Modified",
        state: "Date_Modified"
    },
    {
        name: "",
        state: "History",
    },
]