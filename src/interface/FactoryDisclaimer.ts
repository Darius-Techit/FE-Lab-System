export interface ILimitedReleaseFactoryDisclaimer {
    FD_No: string;
    Season: string;
    Article: string;
    FD_Name: string;
    Model_ID: string;
    Model_Name: string;
    Approved_Date: string;
    Failed_Items: string;
    Comment: string;
    File: string;
    File_Name: string;
    User_Lab: string;
    Modify_Date: string;
    Lab_No: string;
    ID_Register_Test: string;
}

export const TABLE_HEAD = [
    {
        name: "FD No",
        state: "FD_No"
    },
    {
        name: "Season",
        state: "Season"
    },
    {
        name: "Article",
        state: "Article"
    },
    {
        name: "FD Name",
        state: "FD_Name"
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
        name: "Approved Date",
        state: "Approved_Date"
    },
    {
        name: "Failed Items",
        state: "Failed_Items"
    },
    {
        name: "Comment",
        state: "Comment"
    },
    {
        name: "Attachment",
        state: "File_Name"
    },
    {
        name: "User",
        state: "User_Lab"
    },
    {
        name: "Modify Date",
        state: "Modify_Date"
    },
]


export interface IAttachmentFileFactoryDisclaimer {
    ID: string;
    File_Name: string;
    File: string;
    Created_User: string;
    User_Name: string;
    Dated_User: string;
}
