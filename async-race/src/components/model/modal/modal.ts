import './modal.css';
export class Modal {
  public overlay;
  public modal;

  constructor() {
    this.overlay = document.createElement('div');
    this.modal = document.createElement('div');
  }
  public generateModal(content: HTMLElement): void {
    document.documentElement.style.overflowY = 'hidden';
    this.overlay.classList.add('overlay');
    this.modal = document.createElement('div');
    this.modal.classList.add('modal');
    this.generateContent(content);
    this.structureDomElements();
    this.closeHandler();
    document.body.append(this.overlay);
  }
  public closeModal(): void {
    this.overlay.remove();
    document.documentElement.style.overflowY = 'visible';
  }

  public removeOverlay(classToCheck: string, target: EventTarget): void {
    if (target instanceof HTMLElement && target.classList.contains(classToCheck)) {
      this.closeModal();
    }
  }
  private generateContent(content: HTMLElement): void {
    this.modal.append(content);
  }
  private structureDomElements(): void {
    this.overlay.append(this.modal);
  }
  private closeHandler(): void {
    this.overlay.addEventListener('click', (event) => {
      const target = event.target;
      if (target !== null) {
        this.removeOverlay('overlay', target);
      }
    });
  }
}
