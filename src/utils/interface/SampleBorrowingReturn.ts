export interface IReturn {
  ID_Register_Test: string;
  Lab_No: string;
  Season: string;
  Stage: string;
  Article: string;
  Category: string;
  Model_Name: string;
  Test_Type: string;
  Product_Level: string;
  BR_Date: string;
  Booking_Date: string;
  Lab_Receive_Date: string;
  Delivery_Status: string;
  Lab_Status: string;
  Lab_Comment: string;
  Return_Status: boolean;
  Return_Dated: string;
  Lab_Remark: string;
  Staff_ID: string;
  Staff_Name: string;
  Lab_ID: string;
  Lab_Name: string;
}

export interface IReturnFilter {
  Form_Type: string;
  Stage: any;
  Category: string;
  Article: string;
  Lab_No: string;
  Date_Return_From: string;
  Date_Return_To: string;
  Hide_LookSee: boolean;
  Hide_Transfer: boolean;
  Hide_Dropped: boolean;
  Season: string;
  FD_Name: string;
  Test_Type: string;
}

export interface IReturnLabConfirmBell {
  ID_Register_Test: string;
  Lab_No: string;
  Article: string;
  Season: string;
  Size: string;
  Test_Type: string;
  Requested_Take_Back_Date: string;
}
