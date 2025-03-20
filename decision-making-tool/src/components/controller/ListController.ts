import type { ListView } from '../view/list/ListView';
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
  handleLoadListClick: () => void;
  handleTitleInput: (title: string, option: Option) => void;
  handleWeightInput: (weight: string, option: Option) => void;
  handleConfirmModalClick: (textToProcess: string, modal: Modal) => void;
}

export class ListController implements IListController {
  public view!: ListView;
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

  public handleStartClick(): void {
    let count = 0;
    const list = this.options.list;
    if (list.length > 1) {
      for (let i = 0; i < list.length; i++) {
        if (list[i].title !== '' && list[i].weight !== '' && parseInt(list[i].weight) > 0) {
          count++;
        }
        if (count > 1) {
          window.location.hash = '/wheel';
          return;
        }
      }
    }
    this.view.drawModal('startError');
  }

  public handleLoadListClick(): void {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'application/json';
    fileInput.addEventListener('change', (event) => {
      if (event.target instanceof HTMLInputElement) {
        const files = event.target.files;
        if (files && files.length > 0) {
          const file = files[0];
          if (file.type === 'application/json') {
            const reader = new FileReader();
            reader.readAsText(file);
            reader.onload = (e: ProgressEvent<FileReader>): void => {
              if (e.target instanceof FileReader) {
                const jsonString = e.target.result;
                if (typeof jsonString === 'string') {
                  try {
                    const parsed: unknown = JSON.parse(jsonString);
                    if (this.isOptions(parsed)) {
                      this.options.list = parsed.list;
                      this.addOptionsToLocalStorage();
                      this.view.update();
                    } else {
                      this.view.drawModal('error');
                    }
                  } catch {
                    this.view.drawModal('error');
                  }
                }
              }
            };
          }
        }
      }
    });
    fileInput.click();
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
    a.download = 'options.json';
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
        optionsToJoin.push(
          new Option(
            this.options.list.length > 0 ? this.options.list[this.options.list.length - 1].id + i + 1 : 1,
            title,
            weight
          )
        );
      }
    }
    this.options.join(optionsToJoin);
    this.addOptionsToLocalStorage();
    modal.closeModal();
    this.view.update();
  }
  public handleClearListClick(): void {
    this.options.clear();
    this.addOptionsToLocalStorage();
    this.view.update();
  }
  public handlePasteListClick(): void {
    this.view.drawModal('paste');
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
    if (possibleOptions.list?.length !== undefined) {
      for (let i = 0; i < possibleOptions.list?.length; i++) {
        if (typeof possibleOptions.list[i].id !== 'number') {
          return false;
        }
      }
    }
    return typeof possibleOptions.list === 'object';
  }
}
