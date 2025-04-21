import { LoginController } from '../../controller/login-controller';
import { Router } from '../../router/router';
import { createButton, createElement, createInput } from '../../utils/utilities';
import { errors } from '../../models/errors';
import './login.css';

export class LoginView {
  public main: HTMLElement;
  public router: Router;
  private controller: LoginController;
  private fieldset: HTMLFieldSetElement | undefined = undefined;

  constructor(controller: LoginController, router: Router) {
    this.controller = controller;
    this.router = router;
    this.main = router.main;
  }
  public draw(): void {
    document.body.append(this.main);
    this.main.classList.add('login-main');
    this.main.classList.remove('chat-main');
    const loginForm = this.generateForm();
    this.main.append(loginForm);
  }

  public addError(error: string): void {
    switch (error) {
      case errors.CONNECTION_ALREADY_HAS_USER.errorText: {
        createElement({
          element: 'span',
          classes: ['error', 'login-error'],
          text: errors.CONNECTION_ALREADY_HAS_USER.errorToShow,
          parent: this.fieldset,
        });
        break;
      }
      case errors.INCORRECT_PASSWORD.errorText: {
        createElement({
          element: 'span',
          classes: ['error', 'login-error'],
          text: errors.INCORRECT_PASSWORD.errorToShow,
          parent: this.fieldset,
        });
        break;
      }
      case errors.USER_ALREADY_LOGGED_IN.errorText: {
        createElement({
          element: 'span',
          classes: ['error', 'login-error'],
          text: errors.USER_ALREADY_LOGGED_IN.errorToShow,
          parent: this.fieldset,
        });
        break;
      }
    }
  }

  private generateLoginInput(parent: HTMLElement, submitButton: HTMLButtonElement): HTMLInputElement {
    const loginInput = createInput({ classes: ['login-input'], type: 'text', parent: parent });
    loginInput.addEventListener('input', () => this.controller.handleLoginInput(loginInput, parent, submitButton));
    return loginInput;
  }

  private generatePasswordInput(parent: HTMLElement, submitButton: HTMLButtonElement): HTMLInputElement {
    const passwordInput = createInput({ classes: ['password-input'], type: 'password', parent: parent });
    passwordInput.addEventListener('input', () =>
      this.controller.handlePasswordInput(passwordInput, parent, submitButton)
    );
    return passwordInput;
  }

  private generateSubmitButton(parent: HTMLElement): HTMLButtonElement {
    const submitButton = createButton({ type: 'submit', classes: ['button', 'sign-in-button'], parent: parent });
    submitButton.disabled = true;
    submitButton.textContent = 'Sign in';
    return submitButton;
  }

  private generateInfoButton(parent: HTMLElement): HTMLButtonElement {
    const submitButton = createButton({ type: 'button', classes: ['button', 'info-button'], parent: parent });
    submitButton.textContent = 'Info';
    return submitButton;
  }

  private generateForm(): HTMLFormElement {
    const form = document.createElement('form');
    form.classList.add('authentication-form');
    this.fieldset = document.createElement('fieldset');

    form.append(this.fieldset);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.controller.handleSubmitClick();
    });

    const loginLabel = document.createElement('label');
    loginLabel.textContent = 'Login';
    const passwordLabel = document.createElement('label');
    passwordLabel.textContent = 'Password';

    const submitButton = this.generateSubmitButton(form);
    const infoButton = this.generateInfoButton(form);
    infoButton.addEventListener('click', () => this.controller.handleInfoClick());

    const loginContainer = createElement({ classes: ['login-container'], element: 'div' });
    const loginInputContainer = createElement({ element: 'div', classes: ['login-input-container'] });
    loginInputContainer.append(loginLabel);
    this.generateLoginInput(loginInputContainer, submitButton);
    loginContainer.append(loginInputContainer);

    const passwordContainer = createElement({ classes: ['password-container'], element: 'div' });
    const passwordInputContainer = createElement({ element: 'div', classes: ['password-input-container'] });
    passwordInputContainer.append(passwordLabel);
    this.generatePasswordInput(passwordInputContainer, submitButton);
    passwordContainer.append(passwordInputContainer);

    this.fieldset.append(createElement({ element: 'legend', classes: [], text: 'Authorization' }));
    this.fieldset.append(loginContainer);
    this.fieldset.append(passwordContainer);
    return form;
  }
}
