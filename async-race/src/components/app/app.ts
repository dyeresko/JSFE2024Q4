import { GarageController } from '../controller/garage-controller';
import { GarageView } from '../view/garage/garage-view';
import { Router } from '../router/router';
import { createElement } from '../utils/utilities';
import { HeaderController } from '../controller/header-controller';
import { HeaderView } from '../view/header/header';
export class App {
  public garageController: GarageController;
  public garageView: GarageView;
  public headerController: HeaderController;
  public headerView: HeaderView;
  public router: Router;
  constructor() {
    const mainElement = createElement({ element: 'main', classes: ['main'] });
    this.garageController = new GarageController();
    this.router = new Router(mainElement, this.garageController);
    this.garageView = new GarageView(this.garageController, this.router);
    this.garageController.view = this.garageView;
    this.headerController = new HeaderController();
    this.headerView = new HeaderView(this.headerController);
  }
  public start(): void {
    this.headerView.draw();
    this.router.handleRouterEvents();
  }
}
