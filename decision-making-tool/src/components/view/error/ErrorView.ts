import type { Router } from '../../router/Router';
import { createButton, drawButton, createElement } from '../../utils/utils';
import type { ErrorController } from '../../controller/ErrorController';

export class ErrorView {
  public main: HTMLElement;
  public router: Router;
  private controller: ErrorController;
  private list: HTMLElement;
  constructor(controller: ErrorController, router: Router) {
    this.controller = controller;
    this.list = createElement({ element: 'ul', classes: ['option-list'] });
    this.router = router;
    this.main = router.main;
  }
  public draw(): void {
    document.body.append(this.main);
    this.main.textContent = 'Unknown page!';
    this.drawBackButton();
  }
  private drawBackButton(): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'back-button'],
        parent: this.main,
        text: 'Back to main page',
      }),
      () => {
        this.controller.handleBackClick();
      }
    );
  }
}
