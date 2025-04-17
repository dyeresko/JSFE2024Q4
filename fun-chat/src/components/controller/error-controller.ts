import { Router } from '../router/router';
import { ErrorView } from '../view/error/error-view';

export class ErrorController {
  public view: ErrorView;
  constructor(router: Router) {
    this.view = new ErrorView(this, router);
  }
  public handleBackClick(): void {
    globalThis.location.hash = '/';
  }
}
