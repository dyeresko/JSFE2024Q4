import { Router } from '../router/router';
import { ChatView } from '../view/chat/chat-view';
import { WebsocketController } from './websocket-controller';

export class ChatController {
  public view: ChatView;
  private websocketController: WebsocketController;
  private router: Router;

  constructor(websocketController: WebsocketController, router: Router) {
    this.router = router;
    this.websocketController = websocketController;
    this.view = new ChatView(this, router);
  }
}
