import { LoginController } from '../../controller/login-controller';
import { Router } from '../../router/router';
import { createButton, createElement, createInput } from '../../utils/utilities';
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
    const loginForm = this.generateForm();
    this.main.append(loginForm);
  }

  private generateLoginInput(parent: HTMLElement, submitButton: HTMLButtonElement) {
    const loginInput = createInput({ classes: ['login-input'], type: 'text', parent: parent });
    loginInput.addEventListener('input', () => this.controller.handleLoginInput(loginInput, parent, submitButton));
    return loginInput;
  }

  private generatePasswordInput(parent: HTMLElement, submitButton: HTMLButtonElement) {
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
    submitButton.addEventListener('click', () => this.controller.handleSubmitClick());
    return submitButton;
  }

  private generateForm(): HTMLFormElement {
    const form = document.createElement('form');
    form.classList.add('authentication-form');
    const fieldset = document.createElement('fieldset');

    form.append(fieldset);

    const loginLabel = document.createElement('label');
    loginLabel.textContent = 'Login';
    const passwordLabel = document.createElement('label');
    passwordLabel.textContent = 'Password';

    const submitButton = this.generateSubmitButton(form);

    const loginContainer = createElement({ classes: ['login-container'], element: 'div' });
    const loginInputContainer = createElement({ element: 'div', classes: ['login-input-container'] });
    this.generateLoginInput(loginInputContainer, submitButton);
    loginContainer.append(loginLabel);
    loginContainer.append(loginInputContainer);

    const passwordContainer = createElement({ classes: ['password-container'], element: 'div' });
    const passwordInputContainer = createElement({ element: 'div', classes: ['password-input-container'] });
    this.generatePasswordInput(passwordInputContainer, submitButton);
    passwordContainer.append(passwordLabel);
    passwordContainer.append(passwordInputContainer);

    fieldset.append(createElement({ element: 'legend', classes: [], text: 'Authorization' }));
    fieldset.append(loginContainer);
    fieldset.append(passwordContainer);

    return form;
  }
}
