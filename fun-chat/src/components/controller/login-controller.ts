import { Router } from '../router/router';
import { createElement } from '../utils/utilities';
import { LoginView } from '../view/login/login-view';

export class LoginController {
  public view: LoginView;

  constructor() {
    this.view = new LoginView(this, new Router(createElement({ element: 'div', classes: ['undefined'] })));
  }
}
