import { User } from '../models/user';
import { Router } from '../router/router';
import { isUserType } from '../utils/utilities';
import { ChatView } from '../view/chat/chat-view';
import { WebsocketController } from './websocket-controller';

export class ChatController {
  public view: ChatView;
  public user: User | undefined = undefined;
  private websocketController: WebsocketController;
  private router: Router;

  constructor(websocketController: WebsocketController, router: Router) {
    this.router = router;
    this.websocketController = websocketController;
    this.view = new ChatView(this, router);
    const userJson = sessionStorage.getItem('user');
    if (userJson !== 'undefined' && userJson) {
      const userData = JSON.parse(userJson);
      if (userData && isUserType(userData)) {
        this.user = new User(userData.name, userData.password, websocketController);
      }
    }
  }
  public handleLogOutClick() {
    this.user?.logOut();
    sessionStorage.removeItem('user');
    globalThis.location.hash = '/';
  }
}
