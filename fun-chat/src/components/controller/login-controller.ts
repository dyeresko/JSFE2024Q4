import { User } from '../models/user';
import { Request } from '../models/request';
import { Router } from '../router/router';
import { createElement } from '../utils/utilities';
import { LoginView } from '../view/login/login-view';
import { WebsocketController } from './websocket-controller';

export class LoginController {
  public view: LoginView;
  private isLoginValid = false;
  private isPasswordValid = false;
  private passwordLengthText = 'The password must contain at least 5 characters.';
  private loginLengthText = 'The name must consist of 5 - 10 characters';
  private passwordCharacterText = 'The password must contain uppercase and lowercase letter';
  private websocketController: WebsocketController;
  private login: string = '';
  private password: string = '';
  private router: Router;
  private user: User | undefined = undefined;

  constructor(websocketController: WebsocketController, router: Router) {
    this.websocketController = websocketController;
    this.router = router;
    this.view = new LoginView(this, this.router);
    this.websocketController.addHandler((data) => this.handleMessage(data));
  }

  public handleSubmitClick(): void {
    this.user = new User(this.login, this.password, this.websocketController);
    this.user.login();
  }

  public handleLoginInput(input: HTMLInputElement, container: HTMLElement, submitButton: HTMLButtonElement): void {
    const errorLabel = document.querySelector('.login-length');
    const loginError = document.querySelector('.login-error');
    loginError?.remove();
    if (this.validateLogin(input.value)) {
      input.classList.remove('input-error');
      if (errorLabel) {
        errorLabel.remove();
      }
      this.isLoginValid = true;
      this.login = input.value;
    } else {
      if (errorLabel === null) {
        container.parentElement?.append(
          createElement({ element: 'span', classes: ['login-length', 'error'], text: this.loginLengthText })
        );
      }
      input.classList.add('input-error');
      this.isLoginValid = false;
    }
    this.updateSubmitButton(submitButton);
  }

  public handlePasswordInput(input: HTMLInputElement, container: HTMLElement, submitButton: HTMLButtonElement): void {
    const errorLabelLength = document.querySelector('.password-length');
    const errorLabelCharacters = document.querySelector('.password-characters');
    const loginError = document.querySelector('.login-error');
    loginError?.remove();
    if (this.validatePasswordLength(input.value) && this.validatePasswordCharacters(input.value)) {
      input.classList.remove('input-error');
      if (errorLabelLength) errorLabelLength.remove();
      if (errorLabelCharacters) errorLabelCharacters.remove();
      this.isPasswordValid = true;
      this.password = input.value;
    } else {
      input.classList.add('input-error');
      if (this.validatePasswordLength(input.value)) {
        if (errorLabelLength) errorLabelLength.remove();
      } else {
        if (errorLabelLength === null)
          container.parentElement?.append(
            createElement({ element: 'span', classes: ['password-length', 'error'], text: this.passwordLengthText })
          );
      }
      if (this.validatePasswordCharacters(input.value)) {
        if (errorLabelCharacters) errorLabelCharacters.remove();
      } else {
        if (errorLabelCharacters === null)
          container.parentElement?.append(
            createElement({
              element: 'span',
              classes: ['password-characters', 'error'],
              text: this.passwordCharacterText,
            })
          );
      }
      this.isPasswordValid = false;
    }
    this.updateSubmitButton(submitButton);
  }

  public handleInfoClick() {
    globalThis.location.hash = '/info';
  }

  private handleMessage(data: Request): void {
    console.log('MESSAGE');
    if (data.type === 'USER_LOGIN') {
      sessionStorage.setItem('user', JSON.stringify(this.user));
      globalThis.location.hash = '/chat';
    } else if (data.type === 'ERROR') {
      this.view.addError(data.payload.error);
    }
  }

  private validateLogin(loginText: string): boolean {
    if (loginText.length < 5 || loginText.length > 10) {
      return false;
    }
    return true;
  }

  private validatePasswordLength(passwordText: string): boolean {
    if (passwordText.length < 6) {
      return false;
    }
    return true;
  }

  private validatePasswordCharacters(passwordText: string): boolean {
    return /[A-Z]/.test(passwordText) && /[a-z]/.test(passwordText);
  }

  private updateSubmitButton(button: HTMLButtonElement): void {
    button.disabled = this.isLoginValid && this.isPasswordValid ? false : true;
  }
}
