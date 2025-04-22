import { Request } from '../models/request';
import { User } from '../models/user';
import { isUserType } from '../utils/utilities';
import { BannerView } from '../view/banner/banner-view';

export class WebsocketController {
  public socket: WebSocket;
  public handlers: ((message: Request) => void)[];
  public logoutAccounts: User[] = [];
  private urlToConnect = 'ws://localhost:4000/';
  private bannerView: BannerView;
  private websocketHandlers = {
    open: () => this.reLogin(),
    close: () => this.reconnect(),
    error: () => this.reconnect(),
    message: (event: MessageEvent) => this.onMessage(event),
  };

  constructor() {
    this.bannerView = new BannerView();
    this.bannerView.draw();
    this.socket = new WebSocket(this.urlToConnect);
    this.connect();
    this.handlers = [];
  }

  public addHandler(handler: (message: Request) => void): void {
    this.handlers.push(handler);
  }

  public send(message: string): void {
    this.socket.send(message);
  }

  private clearWebsocket(): void {
    if (this.socket) {
      this.socket.removeEventListener('open', this.websocketHandlers.open);
      this.socket.removeEventListener('close', this.websocketHandlers.close);
      this.socket.removeEventListener('error', this.websocketHandlers.error);
      this.socket.removeEventListener('message', this.websocketHandlers.message);
    }
  }

  private connect(): void {
    this.clearWebsocket();
    this.socket = new WebSocket(this.urlToConnect);
    this.socket.addEventListener('open', this.websocketHandlers.open);
    this.socket.addEventListener('close', this.websocketHandlers.close);
    this.socket.addEventListener('error', this.websocketHandlers.error);
    this.socket.addEventListener('message', this.websocketHandlers.message);
  }

  private onMessage(event: MessageEvent): void {
    try {
      const parsed = JSON.parse(event.data);
      for (const handler of this.handlers) {
        handler(parsed);
      }
    } catch (error) {
      console.error(error);
    }
  }

  private reLogin(): void {
    this.bannerView.hide();
    const userJson = sessionStorage.getItem('user');
    for (const user of this.logoutAccounts) {
      user.login();
      user.logOut();
    }
    if (userJson !== 'undefined' && userJson) {
      const userData = JSON.parse(userJson);
      if (userData && isUserType(userData)) {
        const user = new User(userData.name, userData.password, this);
        user.login();
      }
    }
  }

  private reconnect(): void {
    this.bannerView.display();
    setTimeout(() => this.connect(), 1000);
  }
}
