export interface ILimitedReleaseLRTracking {
    Realease_Type: string;
    Rejected_Test_Type: string;
    Lab_No: string;
    Model_Number: string;
    Season: string;
    Model_Name: string;
    Article_Number: string;
    MainArt_SubArt: string;
    Milestone: string;
    Intended_Use: string;
    Category: string;
    Bom_BR_Date: string;
    Supplier_Material_ID: string;
    T2_Supplier_Name: string;
    Material_Name: string;
    ERP_Material_ID: string;
}

export const TABLE_HEAD = [
    {
        name: "Ticket ID",
        state: "Ticket_ID"
    },
    {
        name: "Brand",
        state: "Brand"
    },
    {
        name: "Release Type",
        state: "Release_Type"
    },
    {
        name: "BOM/CWA/BR Date",
        state: "BOM_CWA_BR_Date"
    },
    {
        name: "Creation Center",
        state: "Creation_Center"
    },
    {
        name: "Category",
        state: "Category"
    },
    {
        name: "BU Core",
        state: "BU_Core"
    },
    {
        name: "HQ Developer Email",
        state: "HQ_Developer_Email"
    },
    {
        name: "LO Quality Manager",
        state: "LO_Quality_Manager"
    },
    {
        name: "LO Quality Manager Email",
        state: "LO_Quality_Manager_Email"
    },
    {
        name: "T1 Quality Name",
        state: "T1_Quality_Name"
    },
    {
        name: "T1 Quality Mail",
        state: "T1_Quality_Mail"
    },
    {
        name: "Factory",
        state: "Factory"
    },
    {
        name: "Intended Use",
        state: "Intended_Use"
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
        name: "Milestone",
        state: "Milestone"
    },
    {
        name: "Model Number(s)",
        state: "Model_Number"
    },
    {
        name: "Supplier Material ID",
        state: "Supplier_Material_ID"
    },
    {
        name: "Wear Test Report",
        state: "Wear_Test_Report"
    },
    {
        name: "Date Requested",
        state: "Date_Requested"
    },
    {
        name: "Release/Reject",
        state: "Release_Reject"
    },
    {
        name: "Request Status",
        state: "Request_Status"
    },
    {
        name: "Responsible for Releasing",
        state: "Responsible"
    },
    {
        name: "Request ID",
        state: "Request_ID"
    },
    {
        name: "Requester Email",
        state: "Requester_Email"
    },
    {
        name: "Date Modified",
        state: "Date_Modified"
    },
    {
        name: "Approval",
        state: "Approval"
    },
]