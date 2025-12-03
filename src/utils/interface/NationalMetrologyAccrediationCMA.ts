export interface ICMA {
  ID: string;
  CMA_Code: string;
  CMA_Categories: string;
  Sport_Category: string;
  Intended_Use: string;
}

export interface IAttachmentFileCMA {
  ID: string;
  ID_National_Metrology_Accrediation_CMA: string;
  CMA_Code: string;
  Version: string;
  File_Name: string;
  File: string;
  Created_User: string;
  User_Name: string;
  Dated_User: string;
}
