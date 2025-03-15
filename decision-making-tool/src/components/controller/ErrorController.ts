import type { ErrorView } from '../view/error/ErrorView';

export class ErrorController {
  public view!: ErrorView;
  public handleBackClick(): void {
    window.location.hash = '/';
  }
}
