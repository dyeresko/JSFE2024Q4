import { GarageController } from '../controller/garage-controller';
import { GarageView } from '../view/garage/garage-view';
import { Router } from '../router/router';
import { createElement } from '../utils/utilities';
export class App {
  public controller: GarageController;
  public view: GarageView;
  public router: Router;
  constructor() {
    const mainElement = createElement({ element: 'main', classes: ['main'] });
    this.controller = new GarageController();
    this.router = new Router(mainElement, this.controller);
    this.view = new GarageView(this.controller, this.router);
    this.controller.view = this.view;
  }
  public start(): void {
    this.router.handleRouterEvents();
  }
}
