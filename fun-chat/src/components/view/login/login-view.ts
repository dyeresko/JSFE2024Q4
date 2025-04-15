import { LoginController } from '../../controller/login-controller';
import { Router } from '../../router/router';
import './login.css';

export class LoginView {
  public main: HTMLElement;
  public router: Router;
  private controller: LoginController;

  constructor(controller: LoginController, router: Router) {
    this.controller = controller;
    this.router = router;
    this.main = router.main;
  }
  public draw(): void {
    document.body.append(this.main);
    this.main.textContent = 'Login!';
  }
}
