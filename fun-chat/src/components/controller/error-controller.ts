import { Router } from '../router/router';
import { createElement } from '../utils/utilities';
import { ErrorView } from '../view/error/error-view';

export class ErrorController {
  public view: ErrorView;
  constructor() {
    this.view = new ErrorView(this, new Router(createElement({ element: 'div', classes: ['undefined'] })));
  }
  public handleBackClick(): void {
    globalThis.location.hash = '/';
  }
}
