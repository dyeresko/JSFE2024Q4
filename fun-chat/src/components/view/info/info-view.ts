import type { Router } from '../../router/router';
import { createButton, createElement, drawButton } from '../../utils/utilities';
import { InfoController } from '../../controller/info-controller';
import './info.css';

export class InfoView {
  public main: HTMLElement;
  public router: Router;
  private controller: InfoController;
  private gitHubURL = 'https://github.com/dyeresko';
  private infoText: string[] = [
    'The application is developed to demonstrate the Fun Chat assignment as part of the RSSchool JS/FE 2024Q4 course.',
    "This is a modern, real-time chat application built with WebSockets that allows users to log in, see who's online, and chat instantly with others.",
  ];
  constructor(controller: InfoController, router: Router) {
    this.controller = controller;
    this.router = router;
    this.main = router.main;
  }
  public draw(): void {
    document.body.append(this.main);
    this.main.classList.add('login-main');
    this.drawMainContent();
  }

  private drawMainContent(): void {
    const content = createElement({ element: 'div', classes: ['main-info-content'] });
    createElement({ element: 'h3', classes: ['info-header'], text: 'Fun Chat', parent: content });
    for (const message of this.infoText) {
      createElement({ element: 'label', classes: ['info-text'], text: message, parent: content });
    }
    const link = document.createElement('a');
    link.textContent = "Author's GitHub";
    link.href = this.gitHubURL;
    content.append(link);
    this.drawBackButton(content);
    this.main.append(content);
  }

  private drawBackButton(parent: HTMLElement): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'back-button'],
        parent: parent,
        text: 'Back',
      }),
      () => {
        this.controller.handleBackClick();
      }
    );
  }
}
