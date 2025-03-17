import type { Router } from '../../router/Router';
import type { ListController } from '../../controller/ListController';
import { Modal } from '../../model/Modal/Modal';
import { createButton, createElement, createInput } from '../../utils/utils';
import { drawButton } from '../../utils/utils';

export class ListView {
  public main: HTMLElement;
  public router: Router;
  private controller: ListController;
  private list: HTMLElement;
  private header: HTMLElement;
  constructor(controller: ListController, router: Router) {
    this.controller = controller;
    this.list = createElement({ element: 'ul', classes: ['option-list'] });
    this.router = router;
    this.main = router.main;
    this.header = createElement({ element: 'h1', text: 'Decision making tool', classes: ['header'] });
  }
  public update(): void {
    this.list.remove();
    this.list = createElement({ element: 'ul', classes: ['option-list'] });
    this.drawOptionList();
  }

  public drawModal(modalType: string): void {
    const modal = new Modal();
    if (modalType === 'paste') {
      modal.generateModal(this.getModalContent(modal));
    } else if (modalType === 'error') {
      const paragraph = document.createElement('p');
      paragraph.textContent = 'Incorrect JSON';
      modal.generateModal(this.getErrorModalContent(modal, paragraph));
    } else if (modalType === 'startError') {
      const paragraph = document.createElement('p');
      const text1 = document.createTextNode('Please add at least 2 valid options.');
      const lineBreak = document.createElement('br');
      const text2 = document.createTextNode(
        'An option is considered valid if its title is not empty and its weight is greater than 0'
      );
      paragraph.append(text1);
      paragraph.append(lineBreak);
      paragraph.append(text2);
      modal.generateModal(this.getErrorModalContent(modal, paragraph));
    }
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
    this.drawPasteButton();
    this.drawClearButton();
    this.drawSaveButton();
    this.drawLoadButton();
    this.drawStartButton();
  }
  private drawStartButton(): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'start-button'],
        parent: this.main,
        text: 'Start',
      }),
      () => {
        this.controller.handleStartClick();
      }
    );
  }
  private drawLoadButton(): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'load-list-button'],
        parent: this.main,
        text: 'Load List from file',
      }),
      () => {
        this.controller.handleLoadListClick();
      }
    );
  }
  private drawPasteButton(): void {
    drawButton(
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
  }
  private drawClearButton(): void {
    drawButton(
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
  }
  private drawSaveButton(): void {
    drawButton(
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
        classes: ['ui-button', 'delete'],
        text: 'Delete',
        parent: listItem,
      });
      deleteButton.addEventListener('click', () => this.controller.handleDeleteOptionClick(optionId));
    }
    this.main.prepend(this.list);
    this.header.remove();
    this.header = createElement({ element: 'h1', text: 'Decision making tool', classes: ['header'] });
    this.main.prepend(this.header);
  }

  private getErrorModalContent(modal: Modal, paragraph: HTMLParagraphElement): HTMLElement {
    const modalContent = createElement({ element: 'div', classes: ['modal-error-content'] });
    const errorContent = createElement({ element: 'div', classes: ['error-content'], parent: modalContent });
    errorContent.append(paragraph);
    const cancelButton = this.getCancelButton(modal, 'Close');
    modalContent.append(cancelButton);
    return modalContent;
  }

  private getCancelButton(modal: Modal, text: string): HTMLButtonElement {
    const cancelButton = createButton({ classes: ['ui-button', text], text: text });
    cancelButton.addEventListener('click', () => modal.removeOverlay(text, cancelButton));
    return cancelButton;
  }

  private getModalContent(modal: Modal): HTMLElement {
    const modalContent = createElement({ element: 'div', classes: ['modal-content'] });
    const rows = 12;
    const cols = 64;
    const textArea = document.createElement('textarea');
    textArea.classList.add('text-area');
    textArea.rows = rows;
    textArea.cols = cols;
    textArea.placeholder =
      'Paste a list of new options in a CSV-like format:\ntitle,1                 -> | title                 | 1 |\ntitle with whitespace,2 -> | title with whitespace | 2 |\ntitle , with , commas,3 -> | title , with , commas | 3 |\ntitle with "quotes",4   -> | title with "quotes"   | 4 |';
    textArea.name = 'table';
    modalContent.append(textArea);
    modalContent.append(this.getCancelButton(modal, 'Cancel'));
    const confirmButton = createButton({ classes: ['ui-button', 'confirm'], parent: modalContent, text: 'Confirm' });
    confirmButton.addEventListener('click', () => {
      this.controller.handleConfirmModalClick(textArea.value, modal);
    });
    return modalContent;
  }
}
