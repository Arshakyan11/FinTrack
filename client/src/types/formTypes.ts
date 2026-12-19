export interface RegisterUserType {
  username: string;
  email: string;
  password: string;
}

export interface LoginUserType {
  email: string;
  password: string;
}

export interface LoginRecieveData {
  user: {
    username: string;
    email: string;
  };
  token: string;
}
