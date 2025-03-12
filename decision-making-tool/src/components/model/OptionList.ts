import { Option } from './Option';

type addType = (title: string, weight: number) => void;
type removeType = (id: number) => void;
type clearType = () => void;
type getOptions = () => Option[];
type joinType = (options: Option[]) => void;

interface IOptionList {
  options: Option[];
  add: addType;
  remove: removeType;
  clear: clearType;
  getOptions: getOptions;
  join: joinType;
}

export class OptionList implements IOptionList {
  public options: Option[];
  constructor() {
    this.options = [];
  }
  public add(title: string, weight: number): void {
    this.options.push(new Option(this.options.length, title, weight));
  }
  public remove(id: number): void {
    this.options = this.options.filter((option) => option.id !== id);
  }
  public clear(): void {
    this.options = [];
  }
  public getOptions(): Option[] {
    return this.options;
  }
  public join(options: Option[]): void {
    this.options = this.options.concat(options);
  }
}
