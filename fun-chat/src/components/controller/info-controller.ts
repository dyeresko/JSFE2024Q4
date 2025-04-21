import { Router } from '../router/router';
import { InfoView } from '../view/info/info-view';

export class InfoController {
  public view: InfoView;
  constructor(router: Router) {
    this.view = new InfoView(this, router);
  }
  public handleBackClick(): void {
    globalThis.location.hash = '/';
  }
}
