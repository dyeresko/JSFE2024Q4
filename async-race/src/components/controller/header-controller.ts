import type { ErrorView } from '../view/error/error-view';

export class HeaderController {
  public view!: ErrorView;
  public handleGarageClick(): void {
    globalThis.location.hash = '/';
  }
  public handleWinnersClick(): void {
    globalThis.location.hash = '/winners';
  }
}
