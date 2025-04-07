import { GarageController } from '../../controller/garage-controller';
import { Router } from '../../router/router';
import { createButton, createElement, createInput, drawButton, loadSVG } from '../../utils/utilities';
import { Car } from '../../types/types';
import carURL from '../../assets/images/car-icon.svg';
import finishURL from '../../assets/images/finish-icon.svg';
import './garage.css';
import { Modal } from '../../model/modal/modal';

export class GarageView {
  public main: HTMLElement;
  public garage: HTMLElement;
  public router: Router;
  public updateForm: HTMLElement;
  public modal: Modal;
  private controller: GarageController;
  private garageHeading: HTMLElement;
  private garageHeadingName: string;
  private page: HTMLElement;
  private createForm: HTMLElement;
  constructor(controller: GarageController, router: Router) {
    this.modal = new Modal();
    this.controller = controller;
    this.router = router;
    this.main = router.main;
    this.garageHeadingName = 'Garage';
    this.garageHeading = createElement({
      element: 'h1',
      classes: ['garage-heading'],
      text: `${this.garageHeadingName}()`,
      parent: this.main,
    });
    this.garage = createElement({ element: 'ul', classes: ['garage'], parent: this.main });
    this.page = createElement({ element: 'span', classes: ['page'], text: this.controller.page });
    this.createForm = this.generateCreateForm();
    this.updateForm = this.generateUpdateForm();
  }
  public draw(): void {
    document.body.append(this.main);
    this.drawPagination();
    this.drawCreateForm();
    this.drawGenerateCarsButton(this.main);
    this.drawResetButton(this.main);
    this.drawRaceButton(this.main);
    this.controller.updateCars(Number.parseInt(this.controller.page));
    this.controller.updateTotalCount();
  }
  public updateGarage(cars: Car[]): void {
    this.garage.remove();
    this.garage = createElement({ element: 'ul', classes: ['garage'], parent: this.main });
    this.drawCars(cars);
  }

  private generateCreateForm(): HTMLElement {
    const form = createElement({ element: 'div', classes: ['create-form'], parent: this.main });
    const nameToCreate = createInput({
      element: 'input',
      classes: ['name-to-create'],
      value: this.controller.carNameToCreate,
      placeholder: 'Car name',
      name: 'name-to-create',
      parent: form,
    });
    nameToCreate.addEventListener('input', () => this.controller.handleNameToCreateInput(nameToCreate.value));
    const colorToCreate = createInput({
      element: 'input',
      classes: ['color-to-create'],
      value: this.controller.carColorToCreate,
      name: 'color',
      parent: form,
      type: 'color',
    });
    colorToCreate.addEventListener('input', () => this.controller.handleColorToCreateInput(colorToCreate.value));
    this.drawCreateButton(form);
    return form;
  }

  private generateUpdateForm(): HTMLElement {
    const form = createElement({ element: 'div', classes: ['update-form'] });
    const nameToUpdate = createInput({
      element: 'input',
      classes: ['name-to-update'],
      value: '',
      placeholder: 'Car name',
      name: 'name-to-update',
      parent: form,
    });
    nameToUpdate.addEventListener('input', () => this.controller.handleNameToUpdateInput(nameToUpdate.value));
    const colorToUpdate = createInput({
      element: 'input',
      classes: ['color-to-update'],
      value: '',
      name: 'color',
      parent: form,
      type: 'color',
    });
    colorToUpdate.addEventListener('input', () => this.controller.handleColorToUpdateInput(colorToUpdate.value));
    this.drawUpdateButton(form);
    return form;
  }

  private async drawCars(cars: Car[]): Promise<void> {
    this.controller.carStates = [];
    for (const car of cars) {
      const listItem = createElement({ element: 'li', classes: ['garage'], parent: this.garage });
      const ui = createElement({ element: 'div', classes: ['ui'], parent: listItem });
      this.drawSelectButton(ui, car);
      this.drawDeleteButton(ui, car.id);
      const carSprite = await loadSVG(carURL, car.color);
      const finishSprite = await loadSVG(finishURL);
      const raceField = createElement({ element: 'div', classes: ['race-field'] });
      if (this.controller.raceField.classList.contains('undefined')) {
        this.controller.raceField = raceField;
      }
      if (carSprite !== null) {
        const stopButton = this.createStopEngineButton();
        const startButton = this.drawStartEngineButton(ui, car.id, stopButton);
        stopButton.addEventListener('click', () =>
          this.controller.handleStopEngineClick(car.id, stopButton, startButton)
        );
        stopButton.disabled = true;
        ui.append(stopButton);
        this.controller.carStates.push({ id: car.id, carSprite: carSprite, isAnimating: false });
      }
      createElement({ element: 'span', classes: ['car-name'], text: `${car.name}`, parent: ui });
      listItem.append(raceField);
      if (carSprite !== null && finishSprite !== null) {
        raceField.append(carSprite);
        raceField.append(finishSprite);
      }
    }
  }
  private drawCreateForm(): void {
    this.main.append(this.createForm);
  }
  public updateTotalCount(totalCount: string): void {
    this.garageHeading.textContent = `${this.garageHeadingName}(${totalCount})`;
  }
  public updatePage(page: string): void {
    this.page.textContent = page;
  }
  private drawPagination(): void {
    const pagination = createElement({ element: 'div', classes: ['pagination'], parent: this.main });
    this.drawPrevButton(pagination);
    pagination.append(this.page);
    this.drawNextButton(pagination);
  }

  public drawModal(textContent?: string, contentToAdd?: HTMLElement): void {
    const content =
      contentToAdd === undefined
        ? createElement({
            element: 'div',
            classes: ['modal-content'],
            text: textContent === undefined ? '' : textContent,
          })
        : contentToAdd;
    this.modal = new Modal();
    this.modal.generateModal(content);
  }

  private drawResetButton(parent: HTMLElement): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'reset-button'],
        parent: parent,
        text: 'Reset',
      }),
      () => {
        this.controller.handleResetClick();
      }
    );
  }

  private createStopEngineButton(): HTMLButtonElement {
    const button = createButton({
      element: 'button',
      classes: ['ui-button', 'stop-button'],
      text: 'B',
    });
    return button;
  }

  private drawDeleteButton(parent: HTMLElement, id: number): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'delete-button'],
        parent: parent,
        text: 'Delete',
      }),
      () => {
        this.controller.handleDeleteClick(id);
      }
    );
  }

  private drawStartEngineButton(parent: HTMLElement, id: number, stopButton: HTMLButtonElement): HTMLButtonElement {
    const button = createButton({
      element: 'button',
      classes: ['ui-button', 'start-button'],
      parent: parent,
      text: 'A',
    });
    drawButton(button, () => {
      this.controller.handleStartEngineClick(id, stopButton, button);
    });
    return button;
  }

  private drawGenerateCarsButton(parent: HTMLElement): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'generate-cars-button'],
        parent: parent,
        text: 'Generate Cars',
      }),
      () => {
        this.controller.handleGenerateCarsClick();
      }
    );
  }
  private drawRaceButton(parent: HTMLElement): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'race-button'],
        parent: parent,
        text: 'Race',
      }),
      () => {
        this.controller.handleStartRaceButton();
      }
    );
  }

  private drawCreateButton(parent: HTMLElement): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'confirm-button'],
        parent: parent,
        text: 'Create',
      }),
      () => {
        this.controller.handleConfirmCreationClick();
      }
    );
  }

  private drawUpdateButton(parent: HTMLElement): void {
    const button = createButton({
      element: 'button',
      classes: ['ui-button', 'update-button'],
      parent: parent,
      text: 'Update',
    });
    drawButton(button, () => {
      this.controller.handleUpdateClick();
    });
  }

  private drawSelectButton(parent: HTMLElement, car: Car): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'select-button'],
        parent: parent,
        text: 'Select',
      }),
      () => {
        this.controller.handleSelectClick(car);
      }
    );
  }

  private drawPrevButton(parent: HTMLElement): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'prev-button'],
        parent: parent,
        text: 'Prev',
      }),
      () => {
        this.controller.handlePrevClick();
      }
    );
  }
  private drawNextButton(parent: HTMLElement): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'next-button'],
        parent: parent,
        text: 'Next',
      }),
      () => {
        this.controller.handleNextClick();
      }
    );
  }
}
