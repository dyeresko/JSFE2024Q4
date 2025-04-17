interface IUserLoginSuccess {
  id: string;
  type: 'USER_LOGIN';
  payload: {
    user: {
      login: string;
      isLogined: boolean;
    };
  };
}
interface IUserLoginError {
  id: string;
  type: 'ERROR';
  payload: {
    error: string;
  };
}
export type UserLoginResponse = IUserLoginError | IUserLoginSuccess;
