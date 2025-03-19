import { OptionList } from '../model/OptionList';
import type { WheelView } from '../view/wheel/WheelView';
import type { Option } from '../model/Option';
import winnerSound from '../sounds/winner.mp3';

interface ISound {
  on: boolean;
}

export class WheelController {
  public view!: WheelView;
  public options: OptionList;
  public elementsOnPage: HTMLElement[];
  private time: number;
  private sound: ISound;
  private totalWeightSum: number = 0;
  constructor() {
    this.time = 16;
    this.sound = { on: true };
    this.options = new OptionList();
    this.elementsOnPage = [];
    this.initializeSoundText();
    const optionsString: string = localStorage.getItem('options') ?? 'null';
    if (optionsString === 'null') {
      this.options.add('', '');
    } else {
      const parsed: unknown = JSON.parse(optionsString);
      if (this.isOptions(parsed)) {
        this.options.list = parsed.list;
      } else {
        console.error('Invalid options data');
      }
    }
    for (const option of this.options.list) {
      if (!isNaN(parseFloat(option.weight)) && parseFloat(option.weight) > 0) {
        this.totalWeightSum += parseFloat(option.weight);
      }
    }
  }
  public getShuffledOptions(): Option[] {
    const optionsToShuffle = [...this.options.list];
    for (let i = optionsToShuffle.length - 1; i >= 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [optionsToShuffle[i], optionsToShuffle[j]] = [optionsToShuffle[j], optionsToShuffle[i]];
    }
    return optionsToShuffle;
  }
  public shortenText(context: CanvasRenderingContext2D, maxWidth: number, text: string): string {
    const widthOText = context.measureText(text).width;
    if (widthOText < maxWidth) {
      return text;
    }
    let shortenedText = text;
    while (context.measureText(shortenedText).width > maxWidth) {
      shortenedText = shortenedText.slice(0, shortenedText.length - 1);
    }
    return shortenedText + '...';
  }
  public computeAngle(weight: string): number {
    const fullAngle = 360;
    const weightNum = parseFloat(weight);
    if (!isNaN(weightNum) && weightNum > 0) {
      return (weightNum / this.totalWeightSum) * fullAngle;
    } else {
      return -1;
    }
  }

  public handleTimeInput(element: HTMLInputElement): void {
    this.time = parseInt(element.value);
  }
  public restoreButtons(): void {
    for (const element of this.elementsOnPage) {
      if (element instanceof HTMLButtonElement || element instanceof HTMLInputElement) {
        element.disabled = false;
        if (this.sound.on) {
          const audio = new Audio(winnerSound);
          void audio.play();
        }
      }
    }
  }
  public handlePickButtonClick(): void {
    const timeElement = this.elementsOnPage.find((element) => element instanceof HTMLInputElement);
    this.elementsOnPage.find((element) => element.classList.contains('picked-option'))?.classList.remove('winner');
    if (this.time < 5 || this.time > 30) {
      timeElement?.setCustomValidity('Value must be greater than or equal to 5 and less than 30');
      timeElement?.reportValidity();
      return;
    }
    this.view.spinDuration = this.time * 1000;
    for (const element of this.elementsOnPage) {
      if (element instanceof HTMLButtonElement || element instanceof HTMLInputElement) {
        element.disabled = true;
      }
    }
    this.view.spin();
  }
  public handleBackButtonClick(): void {
    location.hash = '/';
  }
  public initializeSoundText(): void {
    const soundString: string = localStorage.getItem('sound') ?? 'null';
    if (soundString === 'null') {
      this.sound.on = true;
    } else {
      const parsed: unknown = JSON.parse(soundString);
      if (this.isSound(parsed)) {
        this.sound.on = parsed.on;
      } else {
        console.error('Invalid sound data');
      }
    }
  }
  public handleSoundButtonClick(element: HTMLButtonElement): void {
    if (this.sound.on === true) {
      this.sound.on = false;
      element.textContent = '🔇';
    } else {
      this.sound.on = true;
      element.textContent = '🔊';
    }
    const jsonString = JSON.stringify(this.sound, null, 2);
    localStorage.setItem('sound', jsonString);
  }
  public getSound(): boolean {
    return this.sound.on;
  }
  private isSound(obj: unknown): obj is ISound {
    if (typeof obj !== 'object' || obj === null) {
      return false;
    }
    const possibleSound: Partial<ISound> = obj;
    return typeof possibleSound.on === 'boolean';
  }
  private isOptions(obj: unknown): obj is OptionList {
    if (typeof obj !== 'object' || obj === null) {
      return false;
    }
    const possibleOptions: Partial<OptionList> = obj;
    return typeof possibleOptions.list === 'object';
  }
}
