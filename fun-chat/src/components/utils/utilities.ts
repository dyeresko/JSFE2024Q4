import { User } from '../models/user';

type Parameters_ = {
  id?: string;
  element?: string;
  text?: string;
  classes: string[];
  parent?: HTMLElement;
  type?: string;
  value?: string;
  placeholder?: string;
  name?: string;
};

export function addGenericAttributes(element: HTMLElement, parameters: Parameters_): void {
  if (parameters.text) {
    element.textContent = parameters.text;
  }
  if (parameters.classes) {
    for (let index = 0; index < parameters.classes.length; index += 1) {
      element.classList.add(parameters.classes[index]);
    }
  }
  if (parameters.parent) {
    parameters.parent.append(element);
  }
  if (parameters.id) {
    element.id = parameters.id;
  }
}

export function createButton(parameters: Parameters_): HTMLButtonElement {
  const element: HTMLButtonElement = document.createElement('button');
  addGenericAttributes(element, parameters);
  if (parameters.value) {
    element.value = parameters.value;
  }
  if (parameters.name) {
    element.name = parameters.name;
  }
  if (parameters.type === 'submit' || parameters.type === 'reset' || parameters.type === 'button') {
    element.type = parameters.type;
  }
  return element;
}

export function createInput(parameters: Parameters_): HTMLInputElement {
  const element: HTMLInputElement = document.createElement('input');
  addGenericAttributes(element, parameters);
  if (parameters.type) {
    element.type = parameters.type;
  }
  if (parameters.value) {
    element.value = parameters.value;
  }
  if (parameters.placeholder) {
    element.placeholder = parameters.placeholder;
  }
  if (parameters.name) {
    element.name = parameters.name;
  }
  return element;
}

export function createElement(parameters: Parameters_): HTMLElement {
  const element: HTMLElement = parameters.element
    ? document.createElement(parameters.element)
    : document.createElement('div');
  addGenericAttributes(element, parameters);
  return element;
}

export function drawButton(button: HTMLButtonElement, handler: () => void): void {
  button.addEventListener('click', () => handler());
}

export function isUserType(data: unknown): data is User {
  return (
    typeof data === 'object' &&
    data !== null &&
    'id' in data &&
    typeof data.id === 'string' &&
    'name' in data &&
    typeof data.name === 'string' &&
    'password' in data &&
    typeof data.password === 'string' &&
    (!('isValid' in data) || typeof data.isValid === 'boolean')
  );
}
