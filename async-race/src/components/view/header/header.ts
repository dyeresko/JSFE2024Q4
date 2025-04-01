import { HeaderController } from '../../controller/header-controller';
import { createButton, createElement, drawButton } from '../../utils/utilities';

export class HeaderView {
  private header: HTMLElement;
  private controller: HeaderController;
  constructor(controller: HeaderController) {
    this.controller = controller;
    this.header = createElement({ element: 'header', classes: ['header'], parent: document.body });
  }
  public draw(): void {
    document.body.append(this.header);
    this.drawGarageButton();
    this.drawWinnersButton();
  }
  private drawWinnersButton(): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'winners-button'],
        parent: this.header,
        text: 'Winners',
      }),
      () => {
        this.controller.handleWinnersClick();
      }
    );
  }
  private drawGarageButton(): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'garage-button'],
        parent: this.header,
        text: 'Garage',
      }),
      () => {
        this.controller.handleGarageClick();
      }
    );
  }
}
