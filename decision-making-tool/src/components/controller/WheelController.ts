import { OptionList } from '../model/OptionList';
import type { WheelView } from '../view/wheel/WheelView';

export class WheelController {
  public view!: WheelView;
  public options: OptionList;
  constructor() {
    const optionsString: string = localStorage.getItem('options') ?? 'null';
    if (optionsString === 'null') {
      this.options = new OptionList();
      this.options.add('', '');
    } else {
      const parsed: unknown = JSON.parse(optionsString);
      if (this.isOptions(parsed)) {
        this.options = new OptionList();
        this.options.list = parsed.list;
      } else {
        this.options = new OptionList();
        console.error('Invalid options data');
      }
    }
  }
  private isOptions(obj: unknown): obj is OptionList {
    if (typeof obj !== 'object' || obj === null) {
      return false;
    }
    const possibleOptions: Partial<OptionList> = obj;
    return typeof possibleOptions.list === 'object';
  }
}
