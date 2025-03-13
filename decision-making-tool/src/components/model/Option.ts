interface IOption {
  id: number;
  title: string;
  weight: string;
}

export class Option implements IOption {
  public id: number;
  public title: string;
  public weight: string;

  constructor(id: number, title: string, weight: string) {
    this.id = id;
    this.title = title;
    this.weight = weight;
  }
}
