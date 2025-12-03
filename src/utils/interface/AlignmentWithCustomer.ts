export type IAlignmentWithCustomer = {
  ID: string;
  No: string;
  Classification: string;
  Classification_Others: string;
  Document_Content: string;
  Amendment_Content: string;
  Product_Name: string;
  Model_ID: string;
  Article: string;
  Status: string;
  LO_Alignment: string;
  Alignment_Date: string;
  Type: string;
};

export interface IAttachmentFileAlignmentWithCustomer {
  ID: string;
  ID_Alignment_With_Customer: string;
  No: number;
  Version: string;
  File_Name: string;
  File: string;
  User_Name: string;
  Created_User: string;
  Dated_User: string;
}
