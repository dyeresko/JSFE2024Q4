import { WebsocketController } from '../controller/websocket-controller';

export interface IUserStatus {
  login: string;
  isLogined: boolean;
}

export class User {
  public name: string;
  public password: string;
  public id: string;
  private websocketController: WebsocketController;

  constructor(name: string, password: string, websocketController: WebsocketController) {
    this.name = name;
    this.password = password;
    this.id = `user:${this.name}`;
    this.websocketController = websocketController;
  }

  public login() {
    this.websocketController.send(
      JSON.stringify({
        id: this.id,
        type: 'USER_LOGIN',
        payload: {
          user: {
            login: this.name,
            password: this.password,
          },
        },
      })
    );
  }
  public logOut() {
    this.websocketController.send(
      JSON.stringify({
        id: this.id,
        type: 'USER_LOGOUT',
        payload: {
          user: {
            login: this.name,
            password: this.password,
          },
        },
      })
    );
  }
  public getActiveUsers() {
    this.websocketController.send(
      JSON.stringify({
        id: this.id,
        type: 'USER_ACTIVE',
        payload: null,
      })
    );
  }
  public getInactiveUsers() {
    this.websocketController.send(
      JSON.stringify({
        id: this.id,
        type: 'USER_INACTIVE',
        payload: null,
      })
    );
  }
  public sendMessage(to: string, text: string) {
    this.websocketController.send(
      JSON.stringify({
        id: this.id,
        type: 'MSG_SEND',
        payload: {
          message: {
            to: to,
            text: text,
          },
        },
      })
    );
  }
  public getMessagesFromUser(username: string) {
    this.websocketController.send(
      JSON.stringify({
        id: this.id,
        type: 'MSG_FROM_USER',
        payload: {
          user: {
            login: username,
          },
        },
      })
    );
  }

  public deleteMessage(id: string) {
    this.websocketController.send(
      JSON.stringify({
        id: this.id,
        type: 'MSG_DELETE',
        payload: {
          message: {
            id: id,
          },
        },
      })
    );
  }

  public updateMessage(id: string, text: string): void {
    this.websocketController.send(
      JSON.stringify({
        id: this.id,
        type: 'MSG_EDIT',
        payload: {
          message: {
            id: id,
            text: text,
          },
        },
      })
    );
  }
}
