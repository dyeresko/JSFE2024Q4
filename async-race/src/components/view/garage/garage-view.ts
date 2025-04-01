import { GarageController } from '../../controller/garage-controller';
import { Router } from '../../router/router';
import { createElement, loadSVG } from '../../utils/utilities';
import { Car } from '../../types/types';
import carURL from '../../assets/images/car-icon.svg';
export class GarageView {
  public main: HTMLElement;
  public garage: HTMLElement;
  public router: Router;
  private controller: GarageController;
  private garageHeading: HTMLElement;
  private garageHeadingName: string;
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
  }
  public draw(): void {
    document.body.append(this.main);
    this.controller.updateCars();
    this.controller.updateTotalCount();
  }
  public updateGarage(cars: Car[]) {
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
}
