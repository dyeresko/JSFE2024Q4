import type { ListController } from '../../controller/ListController';
import { Modal } from '../../model/Modal/Modal';
import { createButton, createElement, createInput } from '../../utils/utils';

export class ListView {
  private controller: ListController;
  private list: HTMLElement;
  private main: HTMLElement;
  constructor(controller: ListController) {
    this.controller = controller;
    this.list = createElement({ element: 'ul', classes: ['option-list'] });
    this.main = createElement({ element: 'main', classes: ['main'] });
  }
  public update(): void {
    this.list.remove();
    this.list = createElement({ element: 'ul', classes: ['option-list'] });
    this.drawOptionList();
  }

  public drawModal(): void {
    const modal = new Modal();
    modal.generateModal(this.getModalContent(modal));
    addEventListener('keydown', (e) => {
      if (e.code === 'Escape') {
        modal.closeModal();
      }
    });
  }
  public draw(): void {
    document.body.append(this.main);
    this.drawOptionList();
    this.drawButtons();
  }
  private drawButtons(): void {
    this.drawAddButton();
    this.drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'paste-list-button'],
        parent: this.main,
        text: 'Paste List',
      }),
      () => {
        this.controller.handlePasteListClick();
      }
    );
    this.drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'clear-list-button'],
        parent: this.main,
        text: 'Clear List',
      }),
      () => {
        this.controller.handleClearListClick();
      }
    );
    this.drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'save-list-button'],
        parent: this.main,
        text: 'Save List to file',
      }),
      () => {
        this.controller.handleSaveListClick();
      }
    );
  }

  private drawButton(button: HTMLButtonElement, handler: () => void): void {
    button.addEventListener('click', () => handler());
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
      const titleInput = createInput({
        element: 'input',
        classes: ['title'],
        id: `option-#${optionId}`,
        value: `${this.controller.options.list[i].title}`,
        placeholder: 'Title',
        name: 'title',
        parent: listItem,
      });
      titleInput.addEventListener('input', () =>
        this.controller.handleTitleInput(titleInput.value, this.controller.options.list[i])
      );
      const weightInput = createInput({
        element: 'input',
        classes: ['weight'],
        value: `${this.controller.options.list[i].weight}`,
        placeholder: 'Weight',
        name: 'weight',
        parent: listItem,
        type: 'number',
      });
      weightInput.addEventListener('input', () =>
        this.controller.handleWeightInput(weightInput.value, this.controller.options.list[i])
      );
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
  private getModalContent(modal: Modal): HTMLElement {
    const modalContent = createElement({ element: 'div', classes: ['modal-content'] });
    const rows = 12;
    const cols = 64;
    const textArea = document.createElement('textarea');
    textArea.rows = rows;
    textArea.cols = cols;
    textArea.placeholder =
      'Paste a list of new options in a CSV-like format:\ntitle,1                 -> | title                 | 1 |\ntitle with whitespace,2 -> | title with whitespace | 2 |\ntitle , with , commas,3 -> | title , with , commas | 3 |\ntitle with "quotes",4   -> | title with "quotes"   | 4 |';
    textArea.name = 'table';
    modalContent.append(textArea);
    const cancelButton = createButton({ classes: ['ui-button', 'cancel'], parent: modalContent, text: 'Cancel' });
    cancelButton.addEventListener('click', () => modal.removeOverlay('cancel', cancelButton));
    const confirmButton = createButton({ classes: ['ui-button', 'confirm'], parent: modalContent, text: 'Confirm' });
    confirmButton.addEventListener('click', () => {
      this.controller.handleConfirmModalClick(textArea.value, modal);
    });
    return modalContent;
  }
}
