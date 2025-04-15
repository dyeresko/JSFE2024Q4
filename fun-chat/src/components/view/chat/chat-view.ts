import { ChatController } from '../../controller/chat-controller';
import { Router } from '../../router/router';
import './chat.css';

export class ChatView {
  public main: HTMLElement;
  public router: Router;
  private controller: ChatController;

  constructor(controller: ChatController, router: Router) {
    this.controller = controller;
    this.router = router;
    this.main = router.main;
  }
  public draw(): void {
    document.body.append(this.main);
    this.main.textContent = 'Chat!';
  }
}
