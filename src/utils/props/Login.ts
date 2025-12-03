export type UserInfo = {
  userid: string;
  name: string;
  email: string;
  department: string;
  permission: string;
  showAll: boolean;
};

export type Token = {
  accessToken: string | null;
  refreshToken: string | null;
};

export type KnownError = {
  message: string;
  errorMessage: string;
  code: number | undefined;
};

export type LoginDataProps = {
  userid: string;
  password?: string;
  name?: string;
};
