import { WinnersController } from '../../controller/winners-controller';
import { Router } from '../../router/router';
import { createElement } from '../../utils/utilities';

export class WinnersView {
  public main: HTMLElement;
  public router: Router;
  private controller: WinnersController;
  constructor(controller: WinnersController, router: Router) {
    this.controller = controller;
    this.router = router;
    this.main = router.main;
  }
  public draw(): void {
    document.body.append(this.main);
    createElement({ element: 'div', classes: ['winners'], text: 'Winners view', parent: this.main });
  }
}
