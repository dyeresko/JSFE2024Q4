import { Option } from './Option';

type addType = (title: string, weight: string) => void;
type removeType = (id: number) => void;
type clearType = () => void;
type getOptions = () => Option[];
type joinType = (options: Option[]) => void;

interface IOptionList {
  list: Option[];
  add: addType;
  remove: removeType;
  clear: clearType;
  getOptions: getOptions;
  join: joinType;
}

export class OptionList implements IOptionList {
  public list: Option[];
  constructor() {
    this.list = [];
  }
  public add(title: string, weight: string): void {
    this.list.push(new Option(this.list.length > 0 ? this.list[this.list.length - 1].id + 1 : 1, title, weight));
  }
  public remove(id: number): void {
    this.list = this.list.filter((option) => option.id !== id);
  }
  public clear(): void {
    this.list = [];
  }
  public getOptions(): Option[] {
    return this.list;
  }
  public join(options: Option[]): void {
    this.list = this.list.concat(options);
  }
}
