export interface ISampleTestSummary {
    Model_Name: string;
    Article: string;
    Model_ID: string;
    Main_Sub: string;
    Factory_Disclaimer: string;
    ETC: string;
    Stage: string;
    Pending_FGT: string;
    Under_Testing_FGT: string;
    LR_Fail_FGT: string;
    Pending_CMA: string;
    Under_Testing_CMA: string;
    LR_Fail_CMA: string;
    Pending_CT09: string;
    Under_Testing_CT09: string;
    LR_Fail_CT09: string;
    Material_Pending_DTR: string;
    Material_Fail_DTR: string;
    Material_Pass_DTR: string;
    Material_Pending_FTR: string;
    Material_Fail_FTR: string;
    Material_Pass_FTR: string;
}

export interface IPendingSampleTestSummary {
    Stage: string;
    Not_Yet_Booked: string;
    Not_Yet_Delivered: string;
    Return: string;
}

export const TABLE_PENDING = [
    {
        name: "Stage",
        state: "Stage",

    },
    {
        name: "Not Yet Booked",
        state: "Not_Yet_Booked",

    },
    {
        name: "Not Yet Delivered",
        state: "Not_Yet_Delivered",

    },
    {
        name: "Return",
        state: "Return",

    },
]

export const TABLE_UNDER_TESTING = [
    {
        name: "Stage",
        state: "Stage",

    },
    {
        name: "Waiting",
        state: "Waiting",

    },
    {
        name: "Testing",
        state: "Testing",

    },
    {
        name: "ETC",
        state: "ETC",

    },
]

export const TABLE_FAIL_LR = [
    {
        name: "Stage",
        state: "Stage",

    },
    {
        name: "Fail",
        state: "Fail",

    },
    {
        name: "LR",
        state: "LR",

    },
    {
        name: "Failed Items",
        state: "Failed_Items",

    },
    {
        name: "Ticket No.",
        state: "Ticket_No",

    },
]

export const TABLE_HEAD1 = [
    {
        name: "Model Name",
        state: "Model_Name",
        // width: '7%'
    },
    {
        name: "Article",
        state: "Article",
        // width: '7%'
    },
    {
        name: "Model ID",
        state: "Model_ID",
        // width: '7%'
    },
    {
        name: "Main/Sub",
        state: "Main_Sub",
        // width: '7%'
    },
    {
        name: "Factory Disclaimer",
        state: "Factory_Disclaimer",
        // width: '7%'
    },
    {
        name: "Finish Good",
        state: "",
    },
    {
        name: "Material",
        state: "",
    },
    {
        name: "",
        state: "Action",
    },
]

export const TABLE_HEAD2 = [
    {
        name: "FGT",
        state: "",

    },
    {
        name: "CMA",
        state: "",

    },
    {
        name: "CT-09",
        state: "",

    },
    // {
    //     name: "ETC",
    //     state: "ETC",

    // },
    // {
    //     name: "Stage",
    //     state: "Stage",

    // },
    {
        name: "DTR",
        state: "",

    },
    {
        name: "FTR",
        state: "",

    },
]

export const TABLE_HEAD3 = [
    {
        name: "Pending",
        state: "Pending_FGT",
        // width: '7%'
    },
    {
        name: "Under testing",
        state: "Under_Testing_FGT",
        // width: '7%'
    },
    {
        name: "Fail (LR)",
        state: "Fail_FGT",
        // width: '7%'
    },
    {
        name: "Pending",
        state: "Pending_CMA",
        // width: '7%'
    },
    {
        name: "Under testing",
        state: "Under_Testing_CMA",
        // width: '7%'
    },
    {
        name: "Fail (LR)",
        state: "Fail_CMA",
        // width: '7%'
    },
    {
        name: "Pending",
        state: "Pending_CT09",
        // width: '7%'
    },
    {
        name: "Under testing",
        state: "Under_Testing_CT09",
        // width: '7%'
    },
    {
        name: "Fail (LR)",
        state: "Fail_CT09",
        // width: '7%'
    },


    {
        name: "Pending",
        state: "Pending_DTR",
        // width: '7%'
    },
    {
        name: "Fail (LR)",
        state: "Fail_DTR",
        // width: '7%'
    },
    {
        name: "Pass",
        state: "Pass_DTR",
        // width: '7%'
    },
    {
        name: "Pending",
        state: "Pending_FTR",
        // width: '7%'
    },
    {
        name: "Fail (LR)",
        state: "Fail_FTR",
        // width: '7%'
    },
    {
        name: "Pass",
        state: "Pass_FTR",
        // width: '7%'
    },
]

export const fakeData = [
    {
        Model_Name: 'NIZZA',
        Article: 'CQ2332',
        Model_ID: 'EOY06',
        Main_Sub: '',
        Factory_Disclaimer: '',
        ETC: '2017-10-17',
        Stage: 'CR1',
        Pending_FGT: '1',
        Under_Testing_FGT: '3',
        Fail_FGT: '2',
        Pending_CMA: '0',
        Under_Testing_CMA: '1',
        Fail_CMA: '0',
        Pending_CT09: '1',
        Under_Testing_CT09: '0',
        Fail_CT09: '1',
        Pending_DTR: '4',
        Fail_DTR: '5',
        Pass_DTR: '4',
        Pending_FTR: '2',
        Fail_FTR: '1',
        Pass_FTR: '5',
    },
    {
        Model_Name: 'COURTFLASH SPEED 2',
        Article: 'JR4508',
        Model_ID: 'NKR92',
        Main_Sub: '',
        Factory_Disclaimer: '',
        ETC: '2025-6-17',
        Stage: 'CR1',
        Pending_FGT: '1',
        Under_Testing_FGT: '3',
        Fail_FGT: '2',
        Pending_CMA: '0',
        Under_Testing_CMA: '1',
        Fail_CMA: '0',
        Pending_CT09: '1',
        Under_Testing_CT09: '0',
        Fail_CT09: '1',
        Pending_DTR: '4',
        Fail_DTR: '5',
        Pass_DTR: '4',
        Pending_FTR: '2',
        Fail_FTR: '1',
        Pass_FTR: '5',
    },
    {
        Model_Name: 'CAMPUS 00S',
        Article: 'JR1647',
        Model_ID: 'MBV19',
        Main_Sub: '',
        Factory_Disclaimer: '',
        ETC: '2025-5-17',
        Stage: 'CR2',
        Pending_FGT: '1',
        Under_Testing_FGT: '3',
        Fail_FGT: '2',
        Pending_CMA: '0',
        Under_Testing_CMA: '1',
        Fail_CMA: '0',
        Pending_CT09: '1',
        Under_Testing_CT09: '0',
        Fail_CT09: '1',
        Pending_DTR: '4',
        Fail_DTR: '5',
        Pass_DTR: '4',
        Pending_FTR: '2',
        Fail_FTR: '1',
        Pass_FTR: '5',
    },
    {
        Model_Name: 'NETCOURT K',
        Article: 'JR4461',
        Model_ID: 'OOR12',
        Main_Sub: '',
        Factory_Disclaimer: '',
        ETC: '2025-6-11',
        Stage: 'CR1',
        Pending_FGT: '1',
        Under_Testing_FGT: '3',
        Fail_FGT: '2',
        Pending_CMA: '0',
        Under_Testing_CMA: '1',
        Fail_CMA: '0',
        Pending_CT09: '1',
        Under_Testing_CT09: '0',
        Fail_CT09: '1',
        Pending_DTR: '4',
        Fail_DTR: '5',
        Pass_DTR: '4',
        Pending_FTR: '2',
        Fail_FTR: '1',
        Pass_FTR: '5',
    },
    {
        Model_Name: 'GRAND COURT PLATFORM',
        Article: 'IE1089',
        Model_ID: 'NIX16',
        Main_Sub: 'SUB',
        Factory_Disclaimer: '',
        ETC: '2025-06-07',
        Stage: 'CR1',
        Pending_FGT: '1',
        Under_Testing_FGT: '3',
        Fail_FGT: '2',
        Pending_CMA: '0',
        Under_Testing_CMA: '1',
        Fail_CMA: '0',
        Pending_CT09: '1',
        Under_Testing_CT09: '0',
        Fail_CT09: '1',
        Pending_DTR: '4',
        Fail_DTR: '5',
        Pass_DTR: '4',
        Pending_FTR: '2',
        Fail_FTR: '1',
        Pass_FTR: '5',
    },
    {
        Model_Name: 'COURTFLASH SPEED 2',
        Article: 'JR4508',
        Model_ID: 'NKR92',
        Main_Sub: '',
        Factory_Disclaimer: '',
        ETC: '2025-6-17',
        Stage: 'CR1',
        Pending_FGT: '1',
        Under_Testing_FGT: '3',
        Fail_FGT: '2',
        Pending_CMA: '0',
        Under_Testing_CMA: '1',
        Fail_CMA: '0',
        Pending_CT09: '1',
        Under_Testing_CT09: '0',
        Fail_CT09: '1',
        Pending_DTR: '4',
        Fail_DTR: '5',
        Pass_DTR: '4',
        Pending_FTR: '2',
        Fail_FTR: '1',
        Pass_FTR: '5',
    },
    {
        Model_Name: 'NIZZA',
        Article: 'CQ2332',
        Model_ID: 'EOY06',
        Main_Sub: '',
        Factory_Disclaimer: '',
        ETC: '2017-10-17',
        Stage: 'CR1',
        Pending_FGT: '1',
        Under_Testing_FGT: '3',
        Fail_FGT: '2',
        Pending_CMA: '0',
        Under_Testing_CMA: '1',
        Fail_CMA: '0',
        Pending_CT09: '1',
        Under_Testing_CT09: '0',
        Fail_CT09: '1',
        Pending_DTR: '4',
        Fail_DTR: '5',
        Pass_DTR: '4',
        Pending_FTR: '2',
        Fail_FTR: '1',
        Pass_FTR: '5',
    },
    {
        Model_Name: 'NIZZA',
        Article: 'CQ2332',
        Model_ID: 'EOY06',
        Main_Sub: '',
        Factory_Disclaimer: '',
        ETC: '2017-10-17',
        Stage: 'CR1',
        Pending_FGT: '1',
        Under_Testing_FGT: '3',
        Fail_FGT: '2',
        Pending_CMA: '0',
        Under_Testing_CMA: '1',
        Fail_CMA: '0',
        Pending_CT09: '1',
        Under_Testing_CT09: '0',
        Fail_CT09: '1',
        Pending_DTR: '4',
        Fail_DTR: '5',
        Pass_DTR: '4',
        Pending_FTR: '2',
        Fail_FTR: '1',
        Pass_FTR: '5',
    },
]