import { ErrorController } from '../controller/ErrorController';
import { ListController } from '../controller/ListController';
import { WheelController } from '../controller/WheelController';
import { createElement } from '../utils/utils';
import { ErrorView } from '../view/error/ErrorView';
import { ListView } from '../view/list/ListView';
import { WheelView } from '../view/wheel/WheelView';

interface route {
  path: string;
  view: () => void;
}

interface match {
  route: route;
  isMatch: boolean;
}

export class Router {
  public routes: route[];
  public main: HTMLElement;
  private potentialMatches: match[];
  constructor(main: HTMLElement) {
    this.main = main;
    this.routes = this.initializeRoutes();
    this.potentialMatches = this.initializePotentialMatches();
  }

  public popstateEventListener(): void {
    window.addEventListener('hashchange', () => this.start());
    window.addEventListener('load', () => {
      if (!window.location.hash) {
        window.location.hash = '/';
      }
      this.start();
    });
  }

  public start(): void {
    this.potentialMatches = this.initializePotentialMatches();
    const match = this.potentialMatches.find((potentialMatch) => potentialMatch.isMatch);
    if (match === undefined) {
      this.main.remove();
      this.main = createElement({ element: 'main', classes: ['main'] });
      const controller = new ErrorController();
      const view = new ErrorView(controller, this);
      controller.view = view;
      view.draw();
      return;
    }
    match?.route.view();
  }

  private initializePotentialMatches(): match[] {
    return this.routes.map((route) => {
      return {
        route: route,
        isMatch: location.hash.substring(1) === route.path,
      };
    });
  }
  private initializeRoutes(): route[] {
    return [
      {
        path: '/',
        view: (): void => {
          this.main.remove();
          this.main = createElement({ element: 'main', classes: ['main'] });
          const controller = new ListController();
          const view = new ListView(controller, this);
          controller.view = view;
          view.draw();
        },
      },
      {
        path: '/wheel',
        view: (): void => {
          this.main.remove();
          this.main = createElement({ element: 'main', classes: ['main'] });
          const controller = new WheelController();
          const view = new WheelView(controller, this);
          controller.view = view;
          view.draw();
        },
      },
    ];
  }
}
