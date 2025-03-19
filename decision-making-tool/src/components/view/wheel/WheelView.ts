import type { Router } from '../../router/Router';
import type { WheelController } from '../../controller/WheelController';
import {
  createButton,
  drawWheelButton,
  createInput,
  createElement,
  getRandomColor,
  easeOutSine,
  getPercent,
  toDeg,
} from '../../utils/utils';
import type { Option } from '../../model/Option';

export class WheelView {
  public router: Router;
  public wheel: HTMLCanvasElement;
  public spinDuration = 2000;
  private buttonWrapper: HTMLElement;
  private controller: WheelController;
  private main: HTMLElement;
  private currentDegree: number;
  private speed: number = 0;
  private stopSpin: boolean = false;
  private startTime: number = -1;
  private rotation = 0;
  private colors: { r: number; g: number; b: number }[] = [];
  private shuffledOptions: Option[];
  constructor(controller: WheelController, router: Router) {
    this.buttonWrapper = createElement({ element: 'div', classes: ['button-wrapper'] });
    this.rotation = Math.random() * (0.3 - 0.2) + 0.2;
    this.controller = controller;
    this.shuffledOptions = this.controller.getShuffledOptions();
    this.router = router;
    this.main = router.main;
    this.main.append(this.buttonWrapper);
    this.currentDegree = -Math.PI / 2;
    this.wheel = document.createElement('canvas');
    this.controller.options.list.forEach(() => {
      this.colors.push(getRandomColor());
    });
    this.createWheel();
  }
  public draw(): void {
    document.body.append(this.main);
    this.drawBackButton();
    this.drawSoundButton();
    this.drawTimeInput();
    this.drawPickButton();
    this.drawPickedOption();
    this.drawWheel();
    this.main.prepend(createElement({ element: 'h1', text: 'Decision making tool', classes: ['header'] }));
  }

  public animate(timestamp: number): void {
    if (this.startTime === -1) {
      this.startTime = timestamp;
    }
    const decelerationDuration = this.spinDuration / 2;
    const elapsedTime = timestamp - this.startTime;
    if (elapsedTime < decelerationDuration) {
      this.speed = easeOutSine(getPercent(elapsedTime, 0, this.spinDuration));
    } else if (elapsedTime < this.spinDuration) {
      const decelerationTime = elapsedTime - this.spinDuration / 2;
      this.speed = easeOutSine(getPercent(decelerationTime, decelerationDuration, 0));
    } else {
      this.speed = 0;
      this.stopSpin = true;
      this.controller.restoreButtons();
      this.rotation = Math.random() * (0.3 - 0.2) + 0.2;
      this.controller.elementsOnPage
        .find((element) => element.classList.contains('picked-option'))
        ?.classList.add('winner');
    }
    this.currentDegree += this.speed * this.rotation;
    this.createWheel();

    if (!this.stopSpin) {
      requestAnimationFrame((timestamp) => this.animate(timestamp));
    }
  }

  public spin(): void {
    if (this.speed != 0) {
      return;
    }
    this.currentDegree = -Math.PI / 2;
    this.stopSpin = false;
    this.startTime = -1;
    requestAnimationFrame((timestamp) => this.animate(timestamp));
  }

  private drawPickedOption(): void {
    const p = createElement({
      element: 'p',
      classes: ['picked-option'],
      text: 'To start click on pick button',
      parent: this.main,
    });
    this.controller.elementsOnPage.push(p);
  }
  private drawTimeInput(): void {
    const time: HTMLLabelElement = document.createElement('label');
    time.htmlFor = 'time';
    time.classList.add('time-label');
    time.textContent = 'Time: ';
    this.buttonWrapper.append(time);
    const timeInput = createInput({
      element: 'input',
      classes: ['time'],
      value: '16',
      name: 'time',
      parent: this.buttonWrapper,
      type: 'number',
      id: 'time',
    });
    this.controller.elementsOnPage.push(timeInput);
    timeInput.addEventListener('input', () => this.controller.handleTimeInput(timeInput));
  }
  private drawSoundButton(): void {
    const button = createButton({
      element: 'button',
      classes: ['ui-button', 'sound-button'],
      parent: this.buttonWrapper,
      text: this.controller.getSound() ? '🔊' : '🔇',
    });
    this.controller.elementsOnPage.push(button);
    drawWheelButton(button, () => {
      this.controller.handleSoundButtonClick(button);
    });
  }

  private drawBackButton(): void {
    const button = createButton({
      element: 'button',
      classes: ['ui-button', 'back-button'],
      parent: this.buttonWrapper,
      text: 'Back',
    });
    this.controller.elementsOnPage.push(button);
    drawWheelButton(button, () => {
      this.controller.handleBackButtonClick();
    });
  }
  private drawPickButton(): void {
    const button = createButton({
      element: 'button',
      classes: ['ui-button', 'pick-button'],
      parent: this.main,
      text: 'Pick',
    });
    this.controller.elementsOnPage.push(button);
    drawWheelButton(button, () => {
      this.controller.handlePickButtonClick();
    });
  }
  private createSections(
    canvasContext: CanvasRenderingContext2D,
    center: { x: number; y: number },
    radius: number
  ): void {
    let startAngle = this.currentDegree;
    this.shuffledOptions.forEach((option, index) => {
      const angle = this.controller.computeAngle(option.weight);
      if (angle !== -1) {
        const endAngle = startAngle + (angle * Math.PI) / 180;
        const distance = Math.abs(toDeg(endAngle - startAngle) % 360);
        if (toDeg(startAngle) % 360 < 270 && (toDeg(startAngle) % 360) + distance > 270) {
          const el = this.controller.elementsOnPage.find((el) => el.classList.contains('picked-option'));
          if (el !== undefined) {
            el.textContent = option.title;
          }
        }
        canvasContext.beginPath();
        canvasContext.moveTo(center.x, center.y);
        canvasContext.arc(center.x, center.y, radius, startAngle, endAngle);
        canvasContext.closePath();
        canvasContext.fillStyle = `rgb(${this.colors[index].r},${this.colors[index].g}, ${this.colors[index].b})`;
        canvasContext.fill();

        canvasContext.strokeStyle = 'white';
        canvasContext.lineWidth = 1;
        canvasContext.stroke();
        this.drawText(startAngle, endAngle, angle, radius, center, canvasContext, option);
        canvasContext.restore();
        startAngle = endAngle;
      }
    });
    canvasContext.beginPath();
    canvasContext.arc(center.x, center.y, radius, 0, Math.PI * 2);
    canvasContext.strokeStyle = 'black';
    canvasContext.lineWidth = 2;
    canvasContext.stroke();
  }

  private drawText(
    startAngle: number,
    endAngle: number,
    angle: number,
    radius: number,
    center: { x: number; y: number },
    canvasContext: CanvasRenderingContext2D,
    option: Option
  ): void {
    if (Math.abs(endAngle - startAngle) > 0.15) {
      const titleAngle = startAngle + (angle * Math.PI) / 180 / 2;
      const labelRadius = radius / 2;
      const title = {
        x: center.x + labelRadius * Math.cos(titleAngle),
        y: center.y + labelRadius * Math.sin(titleAngle),
      };
      canvasContext.save();
      canvasContext.translate(title.x, title.y);
      canvasContext.rotate(titleAngle);

      canvasContext.textAlign = 'center';
      canvasContext.textBaseline = 'middle';
      canvasContext.font = '16px Verdana';
      canvasContext.fillStyle = 'black';

      canvasContext.fillText(this.controller.shortenText(canvasContext, 150, option.title), 0, 0);
    }
  }

  private createCircle(
    canvasContext: CanvasRenderingContext2D,
    center: { x: number; y: number },
    radius: number
  ): void {
    canvasContext.beginPath();
    canvasContext.arc(center.x, center.y, radius, 0, Math.PI * 2);
    canvasContext.strokeStyle = 'white';
    canvasContext.lineWidth = 2;
    canvasContext.fillStyle = 'white';
    canvasContext.fill();
    canvasContext.stroke();

    canvasContext.beginPath();
    canvasContext.arc(center.x, center.y, radius, 0, Math.PI * 2);
    canvasContext.strokeStyle = 'black';
    canvasContext.lineWidth = 2;
    canvasContext.stroke();
  }

  private createTriangle(
    canvasContext: CanvasRenderingContext2D,
    center: { x: number; y: number },
    radius: number
  ): void {
    const triangleHeight = 20; // Adjust as needed
    const triangleBase = 20;
    canvasContext.beginPath();
    canvasContext.moveTo(center.x, center.y - radius - triangleHeight);
    canvasContext.lineTo(center.x + triangleBase / 2, center.y - radius - triangleHeight);
    canvasContext.lineTo(center.x, center.y - radius);
    canvasContext.lineTo(center.x - triangleBase / 2, center.y - radius - triangleHeight);
    canvasContext.lineTo(center.x, center.y - radius - triangleHeight);
    canvasContext.strokeStyle = 'black';
    canvasContext.stroke();
    canvasContext.closePath();
    canvasContext.fillStyle = 'red';
    canvasContext.fill();
  }

  private createWheel(): void {
    const canvasContext = this.wheel.getContext('2d');
    this.wheel.width = 512;
    this.wheel.height = 570;
    const offset = 10;
    const center = { x: this.wheel.width / 2, y: this.wheel.height / 2 };
    const radius = center.x - 10;
    if (canvasContext !== null) {
      canvasContext.clearRect(0, 0, this.wheel.width, this.wheel.height);
      this.createSections(canvasContext, center, radius);
      this.createCircle(canvasContext, center, radius / offset);
      this.createTriangle(canvasContext, center, radius - 10);
    }
  }
  private drawWheel(): void {
    this.wheel.classList.add('wheel');
    this.main.append(this.wheel);
  }
}
