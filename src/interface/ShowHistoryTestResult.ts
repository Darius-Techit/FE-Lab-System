export interface IHistoryTestResultFGT {
    Article: string;
    Stage: string;
    Lab_Receive_Date: string;
    Code: string;
    ID_Test_Method: string;
    Test_Method_Name: string;
    Version: string;
    Test_Status: string;
    Result: string;
    Evaluation: string;
    Comment: string;
    Create_UserID: string;
    Create_User_Date: string;
}

export interface IHistoryTestResultCT09 {
    Article: string;
    Stage: string;
    Lab_Receive_Date: string;
    ID_Code: string;
    Version: string;
    Minimum_Required_Test: string;
    Weak_Points: string;
    Result: string;
    Create_UserID: string;
    Create_User_Date: string;
}

export interface IHistoryTestResultCMA {
    Article: string;
    Stage: string;
    Lab_Receive_Date: string;
    Method_Name: string;
    Foot: string;
    Version: string;
    Result: string;
    Standard_Requirement_Result: string;
    Extra_10_Requirement_Result: string;
    Extra_20_Requirement_Result: string;
    Evaluation: string;
    Comment: string;
    Create_UserID: string;
    Create_User_Date: string;
}

export const TABLE_HEAD_FGT = [
    {
        name: "Article",
        state: "Article",
    },
    {
        name: "Stage",
        state: "Stage",
    },
    {
        name: "Lab Receive Date",
        state: "Lab_Receive_Date",
    },
    {
        name: "Code",
        state: "Code",
    },
    {
        name: "Method ID",
        state: "ID_Test_Method",
    },
    {
        name: "Method Name",
        state: "Test_Method_Name",
    },
    {
        name: "Ver",
        state: "Version",
    },
    {
        name: "Test Status",
        state: "Test_Status",
    },
    {
        name: "Result",
        state: "Result",
    },
    {
        name: "Evaluation",
        state: "Evaluation",
    },
    {
        name: "Comment",
        state: "Comment",
    },
    {
        name: "User ID",
        state: "Create_UserID",
    },
    {
        name: "User Date",
        state: "Create_User_Date",
    },
]

export const TABLE_HEAD_CMA = [
    {
        name: "Article",
        state: "Article",
    },
    {
        name: "Stage",
        state: "Stage",
    },
    {
        name: "Lab Receive Date",
        state: "Lab_Receive_Date",
    },
    {
        name: "Method Name",
        state: "Method_Name",
    },
    {
        name: "Foot",
        state: "Foot",
    },
    {
        name: "Ver",
        state: "Version",
    },
    {
        name: "Result",
        state: "Result",
    },
    {
        name: "Standard Requirement Result",
        state: "Standard_Requirement_Result",
    },
    {
        name: "Extra 10 Requirement Result",
        state: "Extra_10_Requirement_Result",
    },
    {
        name: "Extra 20 Requirement Result",
        state: "Extra_20_Requirement_Result",
    },
    {
        name: "Evaluation",
        state: "Evaluation",
    },
    {
        name: "Comment",
        state: "Comment",
    },
    {
        name: "User ID",
        state: "Create_UserID",
    },
    {
        name: "User Date",
        state: "Create_User_Date",
    },
]

export const TABLE_HEAD_CT09 = [
    {
        name: "Article",
        state: "Article",
    },
    {
        name: "Stage",
        state: "Stage",
    },
    {
        name: "Lab Receive Date",
        state: "Lab_Receive_Date",
    },
    {
        name: "Code",
        state: "ID_Code",
    },
    {
        name: "Minimum Required Test",
        state: "Minimum_Required_Test",
    },
    {
        name: "Ver",
        state: "Version",
    },
    {
        name: "Result",
        state: "Result",
    },
    {
        name: "Weak Points",
        state: "Weak_Points",
    },
    {
        name: "User ID",
        state: "Create_UserID",
    },
    {
        name: "User Date",
        state: "Create_User_Date",
    },
]