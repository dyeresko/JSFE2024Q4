import type { Router } from '../../router/router';
import { createButton, drawButton } from '../../utils/utilities';
import type { ErrorController } from '../../controller/error-controller';

export class ErrorView {
  public main: HTMLElement;
  public router: Router;
  private controller: ErrorController;
  constructor(controller: ErrorController, router: Router) {
    this.controller = controller;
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
