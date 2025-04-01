import type { ErrorView } from '../view/error/error-view';

export class ErrorController {
  public view!: ErrorView;
  public handleBackClick(): void {
    globalThis.location.hash = '/';
  }
}
