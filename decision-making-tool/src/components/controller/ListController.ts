import { ListView } from '../view/list/ListView';
import { OptionList } from '../model/OptionList';

type handleAddOptionClickType = (title: string, weight: string) => void;
type handleDeleteOptionClickType = (id: number) => void;

interface IListController {
  handleAddOptionClick: handleAddOptionClickType;
  handleDeleteOptionClick: handleDeleteOptionClickType;
}

export class ListController implements IListController {
  public view: ListView;
  public options: OptionList;
  constructor() {
    const optionsString: string = localStorage.getItem('options') ?? 'null';
    this.view = new ListView(this);
    if (optionsString === 'null') {
      this.options = new OptionList();
      this.options.add('', '');
    } else {
      const parsed: unknown = JSON.parse(optionsString);
      console.log(parsed);
      if (this.isOptions(parsed)) {
        this.options = new OptionList();
        this.options.list = parsed.list;
      } else {
        this.options = new OptionList();
        console.error('Invalid options data');
      }
    }
  }
  public handleDeleteOptionClick(id: number): void {
    this.options.remove(id);
    this.addOptionsToLocalStorage();
    this.view.update();
  }
  public handleAddOptionClick(title: string, weight: string): void {
    this.options.add(title, weight);
    this.addOptionsToLocalStorage();
    this.view.update();
  }
  private addOptionsToLocalStorage(): void {
    const jsonString = JSON.stringify(this.options, null, 2);
    localStorage.setItem('options', jsonString);
  }
  private isOptions(obj: unknown): obj is OptionList {
    if (typeof obj !== 'object' || obj === null) {
      return false;
    }
    const possibleOptions: Partial<OptionList> = obj;
    return typeof possibleOptions.list === 'object';
  }
}
