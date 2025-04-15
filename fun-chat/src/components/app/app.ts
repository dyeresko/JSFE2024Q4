import { Router } from '../router/router';
import { createElement } from '../utils/utilities';
export class App {
  public router: Router;
  constructor() {
    const mainElement = createElement({ element: 'main', classes: ['main'] });
    this.router = new Router(mainElement);
  }
  public start(): void {
    this.router.handleRouterEvents();
  }
}
