import { GarageController } from '../../controller/garage-controller';
import { Router } from '../../router/router';
import { createButton, createElement, drawButton, loadSVG } from '../../utils/utilities';
import { Car } from '../../types/types';
import carURL from '../../assets/images/car-icon.svg';
export class GarageView {
  public main: HTMLElement;
  public garage: HTMLElement;
  public router: Router;
  private controller: GarageController;
  private garageHeading: HTMLElement;
  private garageHeadingName: string;
  private page: HTMLElement;
  constructor(controller: GarageController, router: Router) {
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
  }
  public draw(): void {
    document.body.append(this.main);
    this.drawPagination();
    this.controller.updateCars();
    this.controller.updateTotalCount();
  }
  public updateGarage(cars: Car[]) {
    this.garage.remove();
    this.garage = createElement({ element: 'ul', classes: ['garage'], parent: this.main });
    this.drawCars(cars);
  }

  public drawCars(cars: Car[]) {
    for (const car of cars) {
      const listItem = createElement({ element: 'li', classes: ['garage'], parent: this.garage });
      const ui = createElement({ element: 'div', classes: ['car-name'], parent: listItem });
      createElement({ element: 'span', classes: ['car-name'], text: `${car.name}`, parent: ui });
      loadSVG(carURL, listItem, car.color);
    }
  }

  public updateTotalCount(totalCount: string) {
    this.garageHeading.textContent = `${this.garageHeadingName}(${totalCount})`;
  }
  public updatePage(page: string) {
    this.page.textContent = page;
  }
  public drawPagination() {
    const pagination = createElement({ element: 'div', classes: ['pagination'], parent: this.main });
    this.drawPrevButton(pagination);
    pagination.append(this.page);
    this.drawNextButton(pagination);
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
