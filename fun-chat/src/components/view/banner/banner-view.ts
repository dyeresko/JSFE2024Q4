import { createElement } from '../../utils/utilities';
import './banner.css';

export class BannerView {
  private bannerText = 'Connecting to server...';
  private banner: HTMLElement;
  constructor() {
    this.banner = createElement({ element: 'div', classes: ['banner'] });
    const content = createElement({
      element: 'div',
      classes: ['banner-content'],
      parent: this.banner,
    });
    createElement({ element: 'span', classes: ['banner-content-wheel'], parent: content });
    createElement({ element: 'span', classes: ['banner-content-text'], text: this.bannerText, parent: content });
  }

  public draw(): void {
    document.body.append(this.banner);
  }

  public hide(): void {
    this.banner.classList.add('hidden');
  }

  public display(): void {
    this.banner.classList.remove('hidden');
  }
}
