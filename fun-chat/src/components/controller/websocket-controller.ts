import { UserLoginResponse } from '../models/user-login-response';

export class WebsocketController {
  private socket: WebSocket;
  private handlers: ((message: UserLoginResponse) => void)[];
  private urlToConnect = 'ws://localhost:4000/';

  constructor() {
    this.socket = new WebSocket(this.urlToConnect);
    this.handlers = [];
    this.socket.addEventListener('message', (event) => {
      try {
        const parsed = JSON.parse(event.data);
        for (const handler of this.handlers) {
          handler(parsed);
        }
      } catch (error) {
        console.error(error);
      }
    });
  }

  public addHandler(handler: (message: UserLoginResponse) => void) {
    this.handlers.push(handler);
  }

  public send(message: string) {
    this.socket.send(message);
  }
}
