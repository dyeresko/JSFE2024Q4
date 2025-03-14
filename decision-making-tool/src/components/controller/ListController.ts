import { ListView } from '../view/list/ListView';
import { OptionList } from '../model/OptionList';
import { Option } from '../model/Option';
import type { Modal } from '../model/Modal/Modal';

type handleAddOptionClickType = (title: string, weight: string) => void;
type handleDeleteOptionClickType = (id: number) => void;

interface IListController {
  handleAddOptionClick: handleAddOptionClickType;
  handleDeleteOptionClick: handleDeleteOptionClickType;
  handlePasteListClick: () => void;
  handleClearListClick: () => void;
  handleSaveListClick: () => void;
  handleTitleInput: (title: string, option: Option) => void;
  handleWeightInput: (weight: string, option: Option) => void;
  handleConfirmModalClick: (textToProcess: string, modal: Modal) => void;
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

  public handleTitleInput(title: string, option: Option): void {
    option.title = title;
    this.addOptionsToLocalStorage();
  }
  public handleWeightInput(weight: string, option: Option): void {
    option.weight = weight;
    this.addOptionsToLocalStorage();
  }
  public handleSaveListClick(): void {
    const jsonString = JSON.stringify(this.options, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });

    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'data.json';
    document.body.append(a);
    a.click();
    a.remove();
  }

  public handleConfirmModalClick(textToProcess: string, modal: Modal): void {
    const splittedText = textToProcess.split('\n');
    const optionsToJoin: Option[] = [];
    for (let i = 0; i < splittedText.length; i++) {
      const lastIndexOfStringLine = splittedText[i].lastIndexOf(',');
      if (lastIndexOfStringLine !== -1) {
        const title = splittedText[i].slice(0, lastIndexOfStringLine);
        const weight = splittedText[i].slice(lastIndexOfStringLine + 1);
        if (isNaN(parseInt(weight)) && weight !== '') {
          continue;
        }
        optionsToJoin.push(new Option(this.options.list.length + 1 + optionsToJoin.length, title, weight));
      }
    }
    this.options.join(optionsToJoin);
    modal.closeModal();
    this.view.update();
  }
  public handleClearListClick(): void {
    this.options.clear();
    this.addOptionsToLocalStorage();
    this.view.update();
  }
  public handlePasteListClick(): void {
    this.view.drawModal();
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
