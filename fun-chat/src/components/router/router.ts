import { createElement } from '../utils/utilities';
import { ErrorController } from '../controller/error-controller';
import { ErrorView } from '../view/error/error-view';
import { ChatController } from '../controller/chat-controller';
import { ChatView } from '../view/chat/chat-view';
import { LoginController } from '../controller/login-controller';
import { LoginView } from '../view/login/login-view';

type route = {
  path: string;
  view: () => void;
};

type match = {
  route: route;
  isMatch: boolean;
};

export class Router {
  public routes: route[];
  public main: HTMLElement;
  private potentialMatches: match[];
  constructor(main: HTMLElement) {
    this.main = main;
    this.routes = this.initializeRoutes();
    this.potentialMatches = this.initializePotentialMatches();
  }
  public handleRouterEvents(): void {
    globalThis.addEventListener('hashchange', () => {
      this.start();
    });
    globalThis.addEventListener('load', () => {
      if (!globalThis.location.hash) {
        globalThis.location.hash = '/';
      }
      this.start();
    });
    if (sessionStorage.getItem('garagePageNumber') !== null) {
      sessionStorage.setItem('garagePageNumber', '1');
    }
    globalThis.addEventListener('popstate', () => this.start());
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
        isMatch: location.hash.slice(1) === route.path,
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
          const controller = new LoginController();
          const view = new LoginView(controller, this);
          controller.view = view;
          view.draw();
        },
      },
      {
        path: '/chat',
        view: (): void => {
          this.main.remove();
          this.main = createElement({ element: 'main', classes: ['main'] });
          const controller = new ChatController();
          const view = new ChatView(controller, this);
          controller.view = view;
          view.draw();
        },
      },
    ];
  }
}
