export interface IRegister {
  ID_Register_Test: string;
  Lab_No: string;
  Season: string;
  Stage: string;
  Model_Name: string;
  Article: string;
  Test_Type: string;
  Product_Level: string;
  BR_Date: string;
  Cartoon_No: string;
  Total_Testing_Quantity: number;
  Total_Input_Quantity: number;
  Total_Borrow_Quantity: number;
  Total_Stock_Quantity: number;
  Destroy: boolean;
  Estimate_Destroy_Date: string;
  Remark: string;
  Delivery_Status: string;
}

export interface IRegisterFilter {
  Form_Type: string;
  Category: string;
  Article: string;
  Lab_No: string;
  Cartoon_No: string;
  Estimate_Destroy_Year: string;
  Estimate_Destroy_Month: string;
  Season: string;
  FD_Name: string;
  Test_Type: string;
  Hide_LookSee: boolean;
  Hide_Transfer: boolean;
  Hide_Dropped: boolean;
  Destroy: string;
}

export interface IRegisterForm {
  Cartoon_No: string;
  Destroy: boolean;
  Remark: string;
}

export interface IRegisterBorrowing {
  ID: string;
  ID_Register_Test: string;
  Lab_No: string;
  Borrow_Dated: string;
  Return_Dated: string;
  Date_Gap: string;
  Total_Testing_Quantity: number;
  Total_Input_Quantity: number;
  Total_Borrow_Quantity: number;
  Total_Stock_Quantity: number;
  Lab_Status: string;
  Lab_Dated: string;
  Borrow_Status: boolean;
  Return_Status: boolean;
  Staff_ID: string;
  Staff_Name: string;
  Department_Name: string;
  Category: string;
  Lab_User: string;
  Lab_Name: string;
  Borrow_Test_Method: string;
  ETD_Take_Sample: string;
}

export interface IRegisterBorrowingMethod {
  Method_Name: string;
  Test_Type: string;
  Is_Borrow: boolean;
  Is_Check?: boolean;
}

export interface IRegisterLabConfirmBell {
  ID: string;
  Lab_No: string;
  Article: string;
  Season: string;
  Size: string;
  Test_Type: string;
  Register_Borrow_Date: string;
  ETD_Take_Sample: string;
}

export interface IRegisterLabConfirmDestroy {
  Lab_No: string;
  Form_Type: string;
  Season: string;
  Stage: string;
  Model_Name: string;
  Article: string;
  Size: string;
  Total_Testing_Quantity: number;
  Total_Borrow_Quantity: number;
  Total_Stock_Quantity: number;
}
