import { WebsocketController } from '../controller/websocket-controller';

export class User {
  private name: string;
  private password: string;
  private id: string;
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
}
