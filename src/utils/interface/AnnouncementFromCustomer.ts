export type IAnnouncementFromCustomer = {
  ID: string;
  No: string;
  Classification: string;
  Classification_Others: string;
  Announcement_Content: string;
  Amendment_Announcement: string;
  Status: string;
  Type: string;
  Announcement_Date: string;
};

export interface IAttachmentFileAnnouncementFromCustomer {
  ID: string;
  ID_Announcement_From_Customer: string;
  No: number;
  Version: string;
  File_Name: string;
  File: string;
  User_Name: string;
  Created_User: string;
  Dated_User: string;
}
