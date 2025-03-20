import { ListController } from '../controller/ListController';
import { ListView } from '../view/list/ListView';
import { createElement } from '../utils/utils';
import { Router } from '../router/Router';
export class App {
  public controller: ListController;
  public view: ListView;
  public router: Router;
  constructor() {
    const mainElement = createElement({ element: 'main', classes: ['main'] });
    this.controller = new ListController();
    this.router = new Router(mainElement, this.controller);
    this.view = new ListView(this.controller, this.router);
    this.controller.view = this.view;
  }
  public start(): void {
    this.router.popstateEventListener();
    this.router.validateOptions();
  }
}
