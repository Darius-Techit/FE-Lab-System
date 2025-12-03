export interface ILimitedReleaseCMARiskyList {
    Season: string;
    Article: string;
    Model_ID: string;
    Model_Name: string;
    Test_Failure_Item: string;
    Detailed_Reason_For_Failure: string;
    Category: string;
    Code: string;
    Stage: string;
    BR_Date: string;
    Link_To_Test_Data_In_aTP: string;
    LO_Mail: string;
    FD_Mail: string;
    File: string;
    File_Name: string;
    Lab_No: string;
    ID_Register_Test: string;
    Comment: string;
}

export const TABLE_HEAD = [
    {
        name: "Season",
        state: "Season"
    },
    {
        name: "Article",
        state: "Article"
    },
    {
        name: "Model ID",
        state: "Model_ID"
    },
    {
        name: "Model Name",
        state: "Model_Name"
    },
    {
        name: "Test Failure Item",
        state: "Test_Failure_Item"
    },
    {
        name: "Comment",
        state: "Comment"
    },
    {
        name: "Detailed Reason For Failure",
        state: "Detailed_Reason_For_Failure"
    },
    {
        name: "CMA Category",
        state: "Category"
    },
    {
        name: "GB/ES Code",
        state: "Code"
    },
    {
        name: "Stage",
        state: "Stage"
    },
    {
        name: "BR Date",
        state: "BR_Date"
    },
    {
        name: "Link To Test Data In aTP",
        state: "Link_To_Test_Data_In_aTP"
    },
    {
        name: "LO Mail",
        state: "LO_Mail"
    },
    {
        name: "FD Mail",
        state: "FD_Mail"
    },
    {
        name: "Attachment",
        state: "File_Name"
    },
]

export interface IAttachmentFileCMARiskyList {
    ID: string;
    File_Name: string;
    File: string;
    Created_User: string;
    User_Name: string;
    Dated_User: string;
}