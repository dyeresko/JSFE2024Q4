import { Router } from '../router/router';
import { createElement } from '../utils/utilities';
import { LoginView } from '../view/login/login-view';

export class LoginController {
  public view: LoginView;
  private isLoginValid = false;
  private isPasswordValid = false;
  private passwordLengthText = 'The password length must be more than 6';
  private loginLengthText = 'The login length must be more than 5';
  private passwordCharacterText = 'The password must contain uppercase and lowercase letter';

  constructor() {
    this.view = new LoginView(this, new Router(createElement({ element: 'div', classes: ['undefined'] })));
  }

  public handleSubmitClick() {
    console.log('Clicked!');
  }

  public handleLoginInput(input: HTMLInputElement, container: HTMLElement, submitButton: HTMLButtonElement) {
    const errorLabel = document.querySelector('.login-length');
    if (this.validateLogin(input.value)) {
      input.classList.remove('input-error');
      if (errorLabel) {
        errorLabel.remove();
      }
      this.isLoginValid = true;
    } else {
      if (errorLabel === null) {
        container.append(
          createElement({ element: 'label', classes: ['login-length', 'error'], text: this.loginLengthText })
        );
      }
      input.classList.add('input-error');
      this.isLoginValid = false;
    }
    this.updateSubmitButton(submitButton);
  }

  public handlePasswordInput(input: HTMLInputElement, container: HTMLElement, submitButton: HTMLButtonElement) {
    const errorLabelLength = document.querySelector('.password-length');
    const errorLabelCharacters = document.querySelector('.password-characters');
    if (this.validatePasswordLength(input.value) && this.validatePasswordCharacters(input.value)) {
      input.classList.remove('input-error');
      if (errorLabelLength) errorLabelLength.remove();
      if (errorLabelCharacters) errorLabelCharacters.remove();
      this.isPasswordValid = true;
    } else {
      input.classList.add('input-error');
      if (this.validatePasswordLength(input.value)) {
        if (errorLabelLength) errorLabelLength.remove();
      } else {
        if (errorLabelLength === null)
          container.append(
            createElement({ element: 'label', classes: ['password-length', 'error'], text: this.passwordLengthText })
          );
      }
      if (this.validatePasswordCharacters(input.value)) {
        if (errorLabelCharacters) errorLabelCharacters.remove();
      } else {
        if (errorLabelCharacters === null)
          container.append(
            createElement({
              element: 'label',
              classes: ['password-characters', 'error'],
              text: this.passwordCharacterText,
            })
          );
      }
      this.isPasswordValid = false;
    }
    this.updateSubmitButton(submitButton);
  }

  private validateLogin(loginText: string) {
    if (loginText.length < 5) {
      return false;
    }
    return true;
  }

  private validatePasswordLength(passwordText: string) {
    if (passwordText.length < 6) {
      return false;
    }
    return true;
  }

  private validatePasswordCharacters(passwordText: string) {
    return /[A-Z]/.test(passwordText) && /[a-z]/.test(passwordText);
  }

  private updateSubmitButton(button: HTMLButtonElement) {
    button.disabled = this.isLoginValid && this.isPasswordValid ? false : true;
  }
}
