import { ChatController } from '../../controller/chat-controller';
import { Router } from '../../router/router';
import { createButton, createElement, drawButton } from '../../utils/utilities';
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
    this.main.classList.add('chat-main');
    this.main.classList.remove('login-main');
    this.drawHeader();
  }

  public drawHeader(): void {
    const headerSection = createElement({ element: 'section', classes: ['header'] });
    this.main.append(headerSection);
    const userHeader = createElement({
      element: 'h2',
      classes: ['user-header'],
      text: `Welcome ${sessionStorage.getItem('login')}!`,
    });
    const appName = createElement({
      element: 'h2',
      classes: ['chat-name'],
      text: 'Fun Chat',
    });

    headerSection.append(userHeader);
    headerSection.append(appName);
    drawButton(createButton({ classes: ['log-out-button'], parent: headerSection, text: 'Log out' }), () =>
      this.controller.handleLogOutClick()
    );
  }
}
