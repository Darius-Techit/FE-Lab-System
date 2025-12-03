export interface IFootwearStandard {
  Document_ID: string;
  CTQ_Classification: string;
  Old_Code: string;
  Document_Content: string;
  Version: string;
  Status: string;
  Latest_Updated_Date: string;
  Updated_Contents: string;
  Modified_By: string;
  Modified: string;
  Created_By: string;
  Doublicate: string;
}

export interface IAttachmentFileFootwearStandard {
  ID: string;
  Document_ID: string;
  Version: string;
  File_Name: string;
  File: string;
  Created_User: string;
  User_Name: string;
  Dated_User: string;
}
