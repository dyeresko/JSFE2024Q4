import type { ListController } from '../../controller/ListController';

export class ListView {
  private controller: ListController;
  private list: HTMLElement;
  private main: HTMLElement;
  constructor(controller: ListController) {
    this.controller = controller;
    this.list = createElement({ element: 'ul', classes: ['option-list'] });
    this.main = createElement({ element: 'main', classes: ['main'] });
  }
  public draw(): void {
    document.body.append(this.main);
    this.drawOptionList();
    this.drawButtons();
  }
  public update(): void {
    this.list.parentNode?.removeChild(this.list);
    this.list = createElement({ element: 'ul', classes: ['option-list'] });
    this.drawOptionList();
  }
  private drawButtons(): void {
    this.drawAddButton();
  }

  private drawAddButton(): void {
    const addButton = createButton({
      element: 'button',
      classes: ['ui-button', 'add-option-button'],
      parent: this.main,
      text: 'Add Option',
    });
    addButton.addEventListener('click', () => this.controller.handleAddOptionClick('', ''));
  }

  private drawOptionList(): void {
    for (let i = 0; i < this.controller.options.list.length; i++) {
      const optionId = this.controller.options.list[i].id;
      const listItem: HTMLElement = createElement({ element: 'li', classes: ['option'], parent: this.list });
      const id: HTMLLabelElement = document.createElement('label');
      id.htmlFor = `option-#${optionId}`;
      id.classList.add('id');
      id.textContent = `#${optionId}`;
      listItem.append(id);
      createInput({
        element: 'input',
        classes: ['title'],
        id: `option-#${optionId}`,
        value: `${this.controller.options.list[i].title}`,
        placeholder: 'Title',
        name: 'title',
        parent: listItem,
      });
      createInput({
        element: 'input',
        classes: ['weight'],
        value: `${this.controller.options.list[i].weight}`,
        placeholder: 'Weight',
        name: 'weight',
        parent: listItem,
      });
      const deleteButton = createButton({
        element: 'button',
        classes: ['ui-button'],
        text: 'Delete',
        parent: listItem,
      });
      deleteButton.addEventListener('click', () => this.controller.handleDeleteOptionClick(optionId));
    }
    this.main.prepend(this.list);
  }
}

interface Params {
  id?: string;
  element: string;
  text?: string;
  classes: string[];
  parent?: HTMLElement;
  type?: string;
  value?: string;
  placeholder?: string;
  name?: string;
}

function addGenericAttributes(element: HTMLElement, params: Params): void {
  if (params.text) {
    element.textContent = params.text;
  }
  if (params.classes) {
    for (let i = 0; i < params.classes.length; i += 1) {
      element.classList.add(params.classes[i]);
    }
  }
  if (params.parent) {
    params.parent.append(element);
  }
  if (params.id) {
    element.id = params.id;
  }
}

function createButton(params: Params): HTMLButtonElement {
  const element: HTMLButtonElement = document.createElement('button');
  addGenericAttributes(element, params);
  if (params.value) {
    element.value = params.value;
  }
  if (params.name) {
    element.name = params.name;
  }
  return element;
}

function createInput(params: Params): HTMLInputElement {
  const element: HTMLInputElement = document.createElement('input');
  addGenericAttributes(element, params);
  if (params.type) {
    element.type = params.type;
  }
  if (params.value) {
    element.value = params.value;
  }
  if (params.placeholder) {
    element.placeholder = params.placeholder;
  }
  if (params.name) {
    element.name = params.name;
  }
  return element;
}

function createElement(params: Params): HTMLElement {
  const element: HTMLElement = document.createElement(params.element);
  addGenericAttributes(element, params);
  return element;
}
