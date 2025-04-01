import { GarageController } from '../../controller/garage-controller';
import { Router } from '../../router/router';
import { createElement } from '../../utils/utilities';

export class GarageView {
  public main: HTMLElement;
  public router: Router;
  private controller: GarageController;
  constructor(controller: GarageController, router: Router) {
    this.controller = controller;
    this.router = router;
    this.main = router.main;
  }
  public draw(): void {
    document.body.append(this.main);
    createElement({ element: 'div', classes: ['winners'], text: 'Garage view', parent: this.main });
  }
}
