interface IOption {
  id: number;
  title: string;
  weight: number;
}

export class Option implements IOption {
  public id: number;
  public title: string;
  public weight: number;

  constructor(id: number, title: string, weight: number) {
    this.id = id;
    this.title = title;
    this.weight = weight;
  }
}
