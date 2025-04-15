import { Router } from '../router/router';
import { createElement } from '../utils/utilities';
import { ChatView } from '../view/chat/chat-view';

export class ChatController {
  public view: ChatView;

  constructor() {
    this.view = new ChatView(this, new Router(createElement({ element: 'div', classes: ['undefined'] })));
  }
}
