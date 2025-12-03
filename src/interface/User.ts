export interface IUser {
  UserID: string;
  Name: string;
  Department_ID: string;
  Department_Name: string;
  Permission_ID: string;
  Permission_Name: string;
  Leader?: any;
  Manager?: any;
  Category?: string | any;
  IsAction: boolean;
  Created_User: string;
  Dated_User: string;
}

export interface IUserForm {
  UserID: string;
  Name: string;
  Department_ID: string;
  Permission_ID: string;
  IsAction: boolean;
  leaderList?: any;
  managerList?: any;
  Category?: string;
}

export interface IUserLeader {
  ID: string;
  UserID: string;
  Leader_ID: string;
  Leader_Name: string;
}

export interface IUserManager {
  ID: string;
  UserID: string;
  Manager_ID: string;
  Manager_Name: string;
}

export interface IValidationErrors {
  leaderForm?: { [key: number]: string[] };
  managerForm?: { [key: number]: string[] };
}
