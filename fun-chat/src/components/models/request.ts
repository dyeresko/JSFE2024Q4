import { IUserStatus } from './user';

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

interface IUserExternalLogin {
  id: string;
  type: 'USER_EXTERNAL_LOGIN';
  payload: {
    user: IUserStatus;
  };
}

interface IUserExternalLogout {
  id: string;
  type: 'USER_EXTERNAL_LOGOUT';
  payload: {
    user: IUserStatus;
  };
}

interface IUserActive {
  id: string;
  type: 'USER_ACTIVE';
  payload: null;
}

interface IUserActiveResponse {
  id: string;
  type: 'USER_ACTIVE';
  payload: {
    users: IUserStatus[];
  };
}

interface IUserInactive {
  id: string;
  type: 'USER_INACTIVE';
  payload: null;
}

interface IUserInactiveResponse {
  id: string;
  type: 'USER_INACTIVE';
  payload: {
    users: IUserStatus[];
  };
}

export interface IMessage {
  id: string;
  from: string;
  to: string;
  text: string;
  datetime: number;
  status: IStatus;
}

interface IStatus {
  isDelivered: boolean;
  isReaded: boolean;
  isEdited: boolean;
}

interface IMessagesFromUser {
  id: string;
  type: 'MSG_FROM_USER';
  payload: {
    messages: IMessage[];
  };
}

interface IMessageSend {
  id: string;
  type: 'MSG_SEND';
  payload: {
    message: IMessage;
  };
}

interface IDeleteMessage {
  id: null;
  type: 'MSG_DELETE';
  payload: {
    message: {
      id: string;
      status: {
        isDeleted: boolean;
      };
    };
  };
}

interface IEditMessage {
  id: null;
  type: 'MSG_EDIT';
  payload: {
    message: {
      id: string;
      text: string;
    };
  };
}

export type Request =
  | IUserLoginError
  | IUserLoginSuccess
  | IUserExternalLogin
  | IUserExternalLogout
  | IUserActive
  | IUserActiveResponse
  | IUserInactive
  | IUserInactiveResponse
  | IMessageSend
  | IMessagesFromUser
  | IDeleteMessage
  | IEditMessage;
