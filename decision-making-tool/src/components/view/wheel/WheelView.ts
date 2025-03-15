import type { Router } from '../../router/Router';
import type { WheelController } from '../../controller/WheelController';

export class WheelView {
  public router: Router;
  private controller: WheelController;
  private main: HTMLElement;
  constructor(controller: WheelController, router: Router) {
    this.controller = controller;
    this.router = router;
    this.main = router.main;
  }
  public draw(): void {
    document.body.append(this.main);
    this.main.textContent = 'Wheel';
  }
}
