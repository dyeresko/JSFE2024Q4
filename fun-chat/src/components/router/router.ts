import { createElement } from '../utils/utilities';
import { ErrorController } from '../controller/error-controller';
import { ErrorView } from '../view/error/error-view';
import { ChatController } from '../controller/chat-controller';
import { ChatView } from '../view/chat/chat-view';
import { LoginController } from '../controller/login-controller';
import { LoginView } from '../view/login/login-view';
import { WebsocketController } from '../controller/websocket-controller';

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
  private websocketController: WebsocketController;
  constructor(main: HTMLElement) {
    this.main = main;
    this.routes = this.initializeRoutes();
    this.potentialMatches = this.initializePotentialMatches();
    this.websocketController = new WebsocketController();
  }
  public handleRouterEvents(): void {
    globalThis.addEventListener('hashchange', () => {
      console.log('HASH CHANGE');
      this.start();
    });
    globalThis.addEventListener('load', () => {
      if (!globalThis.location.hash) {
        globalThis.location.hash = '/';
      }
      this.start();
    });
    //globalThis.addEventListener('popstate', () => this.start());
  }

  public start(): void {
    this.potentialMatches = this.initializePotentialMatches();
    const match = this.potentialMatches.find((potentialMatch) => potentialMatch.isMatch);
    if (match === undefined) {
      this.main.remove();
      this.main = createElement({ element: 'main', classes: ['main'] });
      const controller = new ErrorController(this);
      const view = new ErrorView(controller, this);
      controller.view = view;
      view.draw();
      return;
    }
    if (sessionStorage.getItem('user')) {
      this.routes.find((route) => route.path === '/chat')?.view();
      console.log('REDIRECTING TO CHAT');
    } else {
      this.routes.find((route) => route.path === '/')?.view();
      console.log('REDIRECTING TO MAIN');
    }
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
          const controller = new LoginController(this.websocketController, this);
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
          const controller = new ChatController(this.websocketController, this);
          const view = new ChatView(controller, this);
          controller.view = view;
          view.draw();
        },
      },
    ];
  }
}
